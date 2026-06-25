import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'
import { retrieveRelevantChunks, buildSystemPrompt, ESCALATE_TOKEN } from '@/lib/knowledge/retrieval'
import { routeAIRequest, textStream, RateLimitError, type ChatMessage } from '@/lib/ai/router'
import { createNotification, emailAdminEscalation } from '@/lib/notify'

export const runtime = 'nodejs'

interface Profile {
  name?: string | null
  phone?: string | null
  email?: string | null
  address?: string | null
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const messages: ChatMessage[] = body.messages ?? []
    const visitorId: string | undefined = body.visitorId
    const profile: Profile = body.profile ?? {}
    let conversationId: string | undefined = body.conversationId

    if (!messages.length) {
      return NextResponse.json({ error: 'messages required' }, { status: 400 })
    }

    const supabase = createServiceClient()
    const lastUser = [...messages].reverse().find((m) => m.role === 'user')

    // ── Resolve / create conversation (with upfront profile) ────────────────
    if (!conversationId) {
      const { data: conv } = await supabase
        .from('conversations')
        .insert({
          visitor_id: visitorId ?? null,
          visitor_name: profile.name ?? null,
          visitor_phone: profile.phone ?? null,
          visitor_email: profile.email ?? null,
          visitor_address: profile.address ?? null,
          status: 'open',
        })
        .select('id')
        .single()
      conversationId = conv?.id

      // Create the lead immediately from the registration form.
      if (conversationId && (profile.name || profile.phone || profile.email)) {
        await supabase.from('leads').insert({
          conversation_id: conversationId,
          name: profile.name ?? null,
          phone: profile.phone ?? null,
          email: profile.email ?? null,
          address: profile.address ?? null,
        })
        createNotification(
          'lead',
          'New lead captured',
          `${profile.name ?? 'A visitor'}${profile.phone ? ` · ${profile.phone}` : ''}`
        ).catch(() => {})
      }
    }

    // Persist the user's message
    if (conversationId && lastUser) {
      await supabase.from('messages').insert({
        conversation_id: conversationId,
        role: 'user',
        content: lastUser.content,
      })
      await supabase.from('conversations').update({ updated_at: new Date().toISOString() }).eq('id', conversationId)
    }

    // ── Build prompt (knowledge + known visitor info) ───────────────────────
    const chunks = await retrieveRelevantChunks(lastUser?.content ?? '', 6)
    const systemPrompt = buildSystemPrompt(chunks, profile)

    // ── Stream the AI reply (Groq → Gemini fallback) ────────────────────────
    let aiStream: ReadableStream<Uint8Array>
    try {
      aiStream = await routeAIRequest({ systemPrompt, messages })
    } catch (err) {
      if (err instanceof RateLimitError) {
        aiStream = textStream("I'm getting a lot of questions right now — could you give me just a moment and try again? Our team will also follow up with you directly.")
      } else {
        console.error('[chat] AI error:', err)
        aiStream = textStream("I'm having a little trouble connecting right now, but our design team has your details and will follow up with you shortly.")
      }
    }

    const convId = conversationId ?? null
    const visibleStream = transformStream(aiStream, convId, lastUser?.content ?? '', supabase)

    return new Response(visibleStream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Conversation-Id': convId ?? '',
        'Cache-Control': 'no-cache, no-transform',
      },
    })
  } catch (err) {
    console.error('[chat] fatal:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

type SB = ReturnType<typeof createServiceClient>

/**
 * Single transform over the AI stream:
 *  - strips the invisible [[ESCALATE]] token from what the visitor sees
 *    (holding back a small tail in case the token is split across chunks),
 *  - accumulates the full reply,
 *  - on completion (flush) persists the assistant message and escalates.
 */
function transformStream(
  source: ReadableStream<Uint8Array>,
  conversationId: string | null,
  lastUserMessage: string,
  supabase: SB
): ReadableStream<Uint8Array> {
  const decoder = new TextDecoder()
  const encoder = new TextEncoder()
  const token = ESCALATE_TOKEN
  const hold = token.length - 1
  let tail = ''
  let full = ''

  const transform = new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      const text = decoder.decode(chunk, { stream: true })
      full += text
      let combined = (tail + text).split(token).join('')
      if (combined.length > hold) {
        controller.enqueue(encoder.encode(combined.slice(0, combined.length - hold)))
        tail = combined.slice(combined.length - hold)
      } else {
        tail = combined
      }
    },
    flush(controller) {
      const rest = tail.split(token).join('')
      if (rest) controller.enqueue(encoder.encode(rest))
      if (conversationId) {
        void persistAndEscalate(supabase, conversationId, full, lastUserMessage)
      }
    },
  })

  return source.pipeThrough(transform)
}

async function persistAndEscalate(supabase: SB, conversationId: string, full: string, lastUserMessage: string) {
  const escalated = full.includes(ESCALATE_TOKEN)
  const clean = full.split(ESCALATE_TOKEN).join('').trim()

  if (clean) {
    await supabase.from('messages').insert({ conversation_id: conversationId, role: 'assistant', content: clean })
  }

  if (!escalated) return

  await supabase.from('conversations').update({ status: 'needs_attention' }).eq('id', conversationId)

  const { data: conv } = await supabase
    .from('conversations')
    .select('visitor_name, visitor_phone, visitor_email')
    .eq('id', conversationId)
    .single()

  await supabase
    .from('leads')
    .upsert(
      { conversation_id: conversationId, needs_attention: true, notes: `Last asked: ${lastUserMessage}`.slice(0, 500) },
      { onConflict: 'conversation_id' }
    )

  createNotification(
    'escalation',
    'A visitor needs human help',
    `${conv?.visitor_name ?? 'A visitor'} asked something Cam couldn't answer.`
  ).catch(() => {})

  emailAdminEscalation({
    visitorName: conv?.visitor_name ?? null,
    visitorPhone: conv?.visitor_phone ?? null,
    visitorEmail: conv?.visitor_email ?? null,
    lastMessage: lastUserMessage,
  }).catch(() => {})
}
