'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { User, AlertTriangle, Send, Loader2 } from 'lucide-react'

interface Message {
  role: string
  content: string
  created_at: string
}

export interface Conversation {
  id: string
  visitor_name: string | null
  visitor_phone: string | null
  visitor_email: string | null
  status: string
  created_at: string
  messages: Message[]
}

export default function ConversationsClient({ initial }: { initial: Conversation[] }) {
  const params = useSearchParams()
  const preselect = params.get('c')
  const [convos, setConvos] = useState<Conversation[]>(initial)
  const [selected, setSelected] = useState<string | null>(preselect ?? initial[0]?.id ?? null)
  const [reply, setReply] = useState('')
  const [sending, setSending] = useState(false)
  const transcriptRef = useRef<HTMLDivElement>(null)

  const active = convos.find((c) => c.id === selected)

  const sortedMessages = useMemo(
    () => [...(active?.messages ?? [])].sort((a, b) => a.created_at.localeCompare(b.created_at)),
    [active]
  )

  useEffect(() => {
    transcriptRef.current?.scrollTo({ top: transcriptRef.current.scrollHeight })
  }, [sortedMessages.length, selected])

  async function sendReply() {
    const content = reply.trim()
    if (!content || sending || !active) return
    setSending(true)
    try {
      const res = await fetch('/api/admin/reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ conversationId: active.id, content }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      const msg: Message = json.message
      setConvos((prev) =>
        prev.map((c) =>
          c.id === active.id ? { ...c, status: 'open', messages: [...c.messages, msg] } : c
        )
      )
      setReply('')
    } catch {
      alert('Failed to send reply. Please try again.')
    } finally {
      setSending(false)
    }
  }

  if (convos.length === 0) {
    return (
      <p className="mt-6 rounded-xl border border-mid bg-white px-5 py-12 text-center text-sm text-stone">
        No conversations yet.
      </p>
    )
  }

  return (
    <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-[320px_1fr]">
      {/* List */}
      <div className="max-h-[72vh] space-y-2 overflow-y-auto">
        {convos.map((c) => (
          <button
            key={c.id}
            onClick={() => setSelected(c.id)}
            className={`w-full rounded-xl border p-4 text-left transition-colors ${
              selected === c.id ? 'border-clay bg-white' : 'border-mid bg-white hover:border-clay/40'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-medium text-dusk">
                <User size={14} className="text-clay" />
                {c.visitor_name || 'Anonymous visitor'}
              </span>
              {c.status === 'needs_attention' && <AlertTriangle size={14} className="text-red-500" />}
            </div>
            <p className="mt-1 truncate text-xs text-stone">
              {c.messages?.[c.messages.length - 1]?.content || 'No messages'}
            </p>
            <p className="mt-1 text-[0.62rem] text-stone/60">{new Date(c.created_at).toLocaleString()}</p>
          </button>
        ))}
      </div>

      {/* Transcript + reply */}
      <div className="flex max-h-[72vh] flex-col rounded-xl border border-mid bg-white">
        {active ? (
          <>
            <div className="border-b border-mid px-5 py-4">
              <h2 className="font-display text-lg text-dusk">{active.visitor_name || 'Anonymous visitor'}</h2>
              <p className="text-xs text-stone">
                {[active.visitor_phone, active.visitor_email].filter(Boolean).join(' · ') || 'No contact details captured'}
              </p>
            </div>

            <div ref={transcriptRef} className="flex-1 space-y-3 overflow-y-auto bg-sand/30 p-5">
              {sortedMessages.length === 0 && (
                <p className="py-8 text-center text-sm text-stone">No messages yet. Start the conversation below.</p>
              )}
              {sortedMessages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[80%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm ${
                      m.role === 'user' ? 'rounded-br-sm bg-clay text-white' : 'rounded-bl-sm border border-mid bg-white text-dusk'
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}
            </div>

            {/* Reply box — admin takeover */}
            <div className="border-t border-mid p-3">
              <div className="flex items-end gap-2">
                <textarea
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault()
                      sendReply()
                    }
                  }}
                  rows={1}
                  placeholder="Reply as the business — the visitor sees this live…"
                  className="max-h-32 flex-1 resize-none rounded-xl border border-mid bg-sand/30 px-4 py-2.5 text-sm text-dusk outline-none focus:border-clay"
                />
                <button
                  onClick={sendReply}
                  disabled={sending || !reply.trim()}
                  aria-label="Send reply"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-clay text-white transition hover:bg-clay-dark disabled:opacity-40"
                >
                  {sending ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                </button>
              </div>
              <p className="mt-1.5 px-1 text-[0.62rem] text-stone/60">
                Your reply appears in the visitor&apos;s chat as a message from J&M Landscape Design.
              </p>
            </div>
          </>
        ) : (
          <p className="px-5 py-12 text-center text-sm text-stone">Select a conversation.</p>
        )}
      </div>
    </div>
  )
}
