import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabase } from '@/lib/supabase/server'

export const runtime = 'nodejs'

/**
 * Admin "human takeover" — lets a logged-in admin reply inside a conversation.
 * The reply is stored as an assistant message so it (a) renders to the visitor
 * exactly like Cam and (b) becomes part of the context if the AI continues.
 */
export async function POST(request: NextRequest) {
  const supabase = await createServerSupabase()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { conversationId, content } = await request.json()
  if (!conversationId || !content?.trim()) {
    return NextResponse.json({ error: 'conversationId and content required' }, { status: 400 })
  }

  const { data: message, error } = await supabase
    .from('messages')
    .insert({ conversation_id: conversationId, role: 'assistant', content: content.trim() })
    .select('role, content, created_at')
    .single()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  // A human has now handled this — clear the "needs attention" flags.
  await supabase.from('conversations').update({ status: 'open', updated_at: new Date().toISOString() }).eq('id', conversationId)
  await supabase.from('leads').update({ needs_attention: false }).eq('conversation_id', conversationId)

  return NextResponse.json({ ok: true, message })
}
