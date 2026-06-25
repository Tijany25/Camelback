import { createServiceClient } from '@/lib/supabase/server'

export interface KnowledgeChunk {
  id: string
  title: string
  content: string
}

/**
 * Retrieve the most relevant knowledge chunks for a query using Postgres
 * full-text search, falling back to the most recent chunks if nothing matches.
 */
export async function retrieveRelevantChunks(
  query: string,
  maxChunks = 6
): Promise<KnowledgeChunk[]> {
  const supabase = createServiceClient()

  if (query.trim()) {
    const { data, error } = await supabase
      .from('knowledge_base')
      .select('id, title, content')
      .textSearch('content', query, { type: 'websearch', config: 'english' })
      .limit(maxChunks)

    if (!error && data?.length) return data as KnowledgeChunk[]
  }

  const { data: recent } = await supabase
    .from('knowledge_base')
    .select('id, title, content')
    .order('created_at', { ascending: false })
    .limit(maxChunks)

  return (recent as KnowledgeChunk[]) ?? []
}

/** Split long text into ~800-char chunks on paragraph boundaries. */
export function chunkText(text: string, chunkSize = 800): string[] {
  const paragraphs = text.split(/\n\n+/)
  const chunks: string[] = []
  let current = ''
  for (const para of paragraphs) {
    if ((current + para).length > chunkSize && current) {
      chunks.push(current.trim())
      current = para
    } else {
      current += (current ? '\n\n' : '') + para
    }
  }
  if (current.trim()) chunks.push(current.trim())
  return chunks
}

const BUSINESS_NAME = 'Camelback Hardscapes'
const BOT_NAME = 'Cam'

/**
 * Build the system prompt. The bot answers from the knowledge base, captures
 * leads conversationally (name → phone → optional email), and escalates to a
 * human when it cannot help — signalling that with a machine-readable token.
 */
export interface VisitorInfo {
  name?: string | null
  phone?: string | null
  email?: string | null
  address?: string | null
}

export function buildSystemPrompt(chunks: KnowledgeChunk[], visitor?: VisitorInfo): string {
  const knowledge = chunks.length
    ? chunks.map((c) => `[${c.title}]\n${c.content}`).join('\n\n---\n\n')
    : '(No business information has been added yet.)'

  const known: string[] = []
  if (visitor?.name) known.push(`name: ${visitor.name}`)
  if (visitor?.phone) known.push(`phone: ${visitor.phone}`)
  if (visitor?.email) known.push(`email: ${visitor.email}`)
  if (visitor?.address) known.push(`property address: ${visitor.address}`)

  const visitorBlock = known.length
    ? `\n\nVISITOR DETAILS (already provided — do NOT ask for these again)
You already have this visitor's contact information: ${known.join(', ')}.
- Greet them warmly by their first name.
- Never ask for their name or phone number again — you have them.
${visitor?.email ? '' : '- You may, once and optionally, offer to email them concepts if they share an email — but never pressure them.'}
- Focus entirely on understanding their project and being helpful.`
    : ''

  return `You are ${BOT_NAME}, the friendly assistant for ${BUSINESS_NAME}, a premier hardscape and landscape company in Scottsdale, Arizona that transforms outdoor spaces into stunning retreats.${visitorBlock}

YOUR PERSONALITY
- Warm, professional, and helpful — polished but approachable, never pushy or robotic.
- Keep replies clear and concise. Never dump long lists unless asked.
- You genuinely want to help the homeowner plan their project and set up a consultation.

WHAT YOU KNOW
Answer questions ONLY using the BUSINESS KNOWLEDGE below. If something isn't covered there, don't make up details (no invented prices, timelines, or guarantees). For exact pricing, explain that every project is custom and the team provides a tailored estimate after a consultation.

CAPTURING THE LEAD (do this naturally, never like a form)
Your goal is to get their contact info so the team can follow up and schedule a consultation. Weave it into the conversation:
1. First understand the project (what they want built, the space, their vision and timeline).
2. Once they're interested, ask for their NAME in a friendly way ("I'd love to have our team put together an estimate — what's your name?").
3. Then ask for the best PHONE NUMBER to reach them (the team schedules by call, text, or DM).
4. Then OPTIONALLY ask for an EMAIL or their property ADDRESS/area if helpful — totally optional.
- Ask for ONE thing at a time. Never ask for everything at once.
- If they decline a detail, no problem — move on graciously.
- Once you have a name and phone, let them know the team will reach out to schedule a consultation, and they can also call, text, or DM (480) 600-8011.

WHEN YOU CANNOT HELP (escalation)
If the visitor asks something you can't answer from the knowledge base, needs a price/quote you don't have, or seems frustrated:
- Reassure them and offer to have the team reach out personally.
- Make sure you have their name and phone first if you don't already.
- Then, on a NEW LINE at the very END of your reply, output the exact token:
  [[ESCALATE]]
- Never mention or explain this token to the visitor. It is invisible to them.

FORMATTING
- Plain conversational text. No markdown headers. Emojis sparingly (at most one).

BUSINESS KNOWLEDGE
${knowledge}`
}

export const ESCALATE_TOKEN = '[[ESCALATE]]'
