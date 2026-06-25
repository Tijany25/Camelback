import OpenAI from 'openai'
import { GoogleGenerativeAI } from '@google/generative-ai'

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

export class RateLimitError extends Error {
  constructor(public provider: string) {
    super(`Rate limit exceeded for ${provider}`)
    this.name = 'RateLimitError'
  }
}

function isRateLimitErr(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false
  const e = err as Record<string, unknown>
  if (e.status === 429 || e.statusCode === 429) return true
  const msg = String(e.message ?? '').toLowerCase()
  return msg.includes('rate limit') || msg.includes('quota') || msg.includes('429') || msg.includes('resource_exhausted')
}

/** Encode a plain string as a UTF-8 ReadableStream (for static replies). */
export function textStream(text: string): ReadableStream<Uint8Array> {
  return new ReadableStream({
    start(controller) {
      controller.enqueue(new TextEncoder().encode(text))
      controller.close()
    },
  })
}

interface RouteOptions {
  systemPrompt: string
  messages: ChatMessage[]
}

/**
 * Streams a chat completion. Tries Groq first; on rate-limit (or missing key)
 * falls back to Gemini. Throws if neither is configured.
 */
export async function routeAIRequest(opts: RouteOptions): Promise<ReadableStream<Uint8Array>> {
  const groqKey = process.env.GROQ_API_KEY
  const geminiKey = process.env.GEMINI_API_KEY

  if (groqKey) {
    try {
      return await streamGroq(groqKey, opts)
    } catch (err) {
      if (!isRateLimitErr(err) || !geminiKey) {
        if (geminiKey) {
          // Non-rate-limit Groq failure — still try Gemini as a safety net.
          return await streamGemini(geminiKey, opts)
        }
        throw err
      }
      // rate-limited → fall through to Gemini
    }
  }

  if (geminiKey) {
    return await streamGemini(geminiKey, opts)
  }

  throw new Error('No AI provider configured. Set GROQ_API_KEY and/or GEMINI_API_KEY.')
}

async function streamGroq(apiKey: string, { systemPrompt, messages }: RouteOptions) {
  const client = new OpenAI({ apiKey, baseURL: 'https://api.groq.com/openai/v1' })
  const model = process.env.GROQ_MODEL || 'llama-3.3-70b-versatile'

  let completion
  try {
    completion = await client.chat.completions.create({
      model,
      stream: true,
      temperature: 0.6,
      messages: [{ role: 'system', content: systemPrompt }, ...messages],
    })
  } catch (err) {
    if (isRateLimitErr(err)) throw new RateLimitError('groq')
    throw err
  }

  return new ReadableStream<Uint8Array>({
    async start(controller) {
      const encoder = new TextEncoder()
      try {
        for await (const chunk of completion) {
          const text = chunk.choices[0]?.delta?.content ?? ''
          if (text) controller.enqueue(encoder.encode(text))
        }
      } catch (err) {
        if (isRateLimitErr(err)) throw new RateLimitError('groq')
        throw err
      } finally {
        controller.close()
      }
    },
  })
}

async function streamGemini(apiKey: string, { systemPrompt, messages }: RouteOptions) {
  const genAI = new GoogleGenerativeAI(apiKey)
  const modelName = process.env.GEMINI_MODEL || 'gemini-2.0-flash'
  const model = genAI.getGenerativeModel({ model: modelName, systemInstruction: systemPrompt })

  // Gemini requires alternating roles and uses 'model' for assistant turns.
  const history = messages.slice(0, -1).map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }))
  const last = messages[messages.length - 1]

  let result
  try {
    const chat = model.startChat({ history })
    result = await chat.sendMessageStream(last.content)
  } catch (err) {
    if (isRateLimitErr(err)) throw new RateLimitError('gemini')
    throw err
  }

  return new ReadableStream<Uint8Array>({
    async start(controller) {
      const encoder = new TextEncoder()
      try {
        for await (const chunk of result.stream) {
          const text = chunk.text()
          if (text) controller.enqueue(encoder.encode(text))
        }
      } catch (err) {
        if (isRateLimitErr(err)) throw new RateLimitError('gemini')
        throw err
      } finally {
        controller.close()
      }
    },
  })
}
