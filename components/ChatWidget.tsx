'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, X, Send, Leaf } from 'lucide-react'

interface Msg {
  role: 'user' | 'assistant'
  content: string
}

interface Profile {
  name: string
  phone: string
  email?: string
  address?: string
}

const LS_VISITOR = 'sl_visitor_id'
const LS_PROFILE = 'sl_profile'
const LS_CONVO = 'sl_conversation_id'

function greeting(name: string) {
  const first = name.trim().split(/\s+/)[0]
  return `Hi ${first}! 👋 I'm Cam with Camelback Hardscapes. What outdoor project can we help with — a paver patio, retaining wall, outdoor living space, or a full backyard transformation? I can get you set up for a consultation.`
}

function getVisitorId() {
  let id = localStorage.getItem(LS_VISITOR)
  if (!id) {
    id = crypto.randomUUID()
    localStorage.setItem(LS_VISITOR, id)
  }
  return id
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [messages, setMessages] = useState<Msg[]>([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [hydrated, setHydrated] = useState(false)
  const conversationId = useRef<string | null>(null)
  const persistedCount = useRef(0) // # of server-persisted messages we've shown
  const busyRef = useRef(false) // pauses polling while streaming
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  // ── Restore profile + history on mount ──────────────────────────────────
  useEffect(() => {
    const stored = localStorage.getItem(LS_PROFILE)
    const convo = localStorage.getItem(LS_CONVO)
    conversationId.current = convo

    if (stored) {
      const p: Profile = JSON.parse(stored)
      setProfile(p)
      if (convo) {
        fetch(`/api/chat/history?conversationId=${convo}`)
          .then((r) => r.json())
          .then((data: { messages: Msg[] }) => {
            if (data.messages?.length) {
              persistedCount.current = data.messages.length
              setMessages(data.messages)
            } else {
              setMessages([{ role: 'assistant', content: greeting(p.name) }])
            }
          })
          .catch(() => setMessages([{ role: 'assistant', content: greeting(p.name) }]))
          .finally(() => setHydrated(true))
      } else {
        setMessages([{ role: 'assistant', content: greeting(p.name) }])
        setHydrated(true)
      }
    } else {
      setHydrated(true)
    }
  }, [])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, open, profile])

  // ── Poll for admin replies while the chat is open ───────────────────────
  useEffect(() => {
    if (!open || !profile) return
    const interval = setInterval(async () => {
      const convo = conversationId.current
      if (!convo || busyRef.current) return
      try {
        const res = await fetch(`/api/chat/history?conversationId=${convo}`)
        const data: { messages: Msg[] } = await res.json()
        const server = data.messages ?? []
        // New messages beyond what we've shown = an admin reply.
        if (server.length > persistedCount.current) {
          const fresh = server.slice(persistedCount.current)
          persistedCount.current = server.length
          setMessages((prev) => [...prev, ...fresh])
        }
      } catch {
        /* ignore transient poll errors */
      }
    }, 5000)
    return () => clearInterval(interval)
  }, [open, profile])

  function startChat(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const p: Profile = {
      name: String(fd.get('name') || '').trim(),
      phone: String(fd.get('phone') || '').trim(),
      email: String(fd.get('email') || '').trim() || undefined,
      address: String(fd.get('address') || '').trim() || undefined,
    }
    if (!p.name || !p.phone) return
    getVisitorId()
    localStorage.setItem(LS_PROFILE, JSON.stringify(p))
    setProfile(p)
    setMessages([{ role: 'assistant', content: greeting(p.name) }])
  }

  async function send() {
    const text = input.trim()
    if (!text || busy || !profile) return
    setInput('')
    const next = [...messages, { role: 'user' as const, content: text }]
    setMessages([...next, { role: 'assistant', content: '' }])
    setBusy(true)
    busyRef.current = true

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: next,
          visitorId: getVisitorId(),
          conversationId: conversationId.current,
          profile,
        }),
      })

      const cid = res.headers.get('X-Conversation-Id')
      if (cid) {
        conversationId.current = cid
        localStorage.setItem(LS_CONVO, cid)
      }

      if (!res.body) throw new Error('no body')
      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let acc = ''
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        acc += decoder.decode(value, { stream: true })
        setMessages((prev) => {
          const copy = [...prev]
          copy[copy.length - 1] = { role: 'assistant', content: acc }
          return copy
        })
      }
      if (!acc.trim()) {
        setMessages((prev) => {
          const copy = [...prev]
          copy[copy.length - 1] = { role: 'assistant', content: "Sorry — I didn't catch that. Could you rephrase?" }
          return copy
        })
      }
    } catch {
      setMessages((prev) => {
        const copy = [...prev]
        copy[copy.length - 1] = {
          role: 'assistant',
          content: "I'm having trouble connecting, but our team has your details and will reach out shortly.",
        }
        return copy
      })
    } finally {
      // The server persisted both the user message and the assistant reply.
      persistedCount.current += 2
      busyRef.current = false
      setBusy(false)
    }
  }

  const lastEmpty = busy && messages[messages.length - 1]?.content === ''

  return (
    <>
      <motion.button
        aria-label="Chat with Camelback Hardscapes"
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-5 right-5 z-[300] flex h-14 w-14 items-center justify-center rounded-full bg-clay text-white shadow-lg animate-soft-pulse md:bottom-7 md:right-7"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X size={24} />
            </motion.span>
          ) : (
            <motion.span key="c" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <MessageCircle size={24} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className="fixed bottom-24 right-3 left-3 z-[300] flex h-[72vh] max-h-[600px] flex-col overflow-hidden rounded-2xl border border-mid bg-white shadow-2xl sm:left-auto sm:right-5 sm:w-[390px] md:bottom-28 md:right-7"
          >
            {/* Header */}
            <div className="flex items-center gap-3 bg-dusk px-5 py-4 text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-clay">
                <Leaf size={18} />
              </span>
              <div className="leading-tight">
                <p className="font-display text-lg">Cam</p>
                <p className="text-[0.66rem] uppercase tracking-[0.2em] text-white/55">Camelback Hardscapes</p>
              </div>
              <span className="ml-auto flex items-center gap-1.5 text-[0.66rem] text-white/55">
                <span className="h-2 w-2 rounded-full bg-green-400" /> Online
              </span>
            </div>

            {!hydrated ? (
              <div className="flex flex-1 items-center justify-center bg-sand/40 text-sm text-stone">Loading…</div>
            ) : !profile ? (
              <RegistrationForm onSubmit={startChat} />
            ) : (
              <>
                <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-sand/40 px-4 py-4">
                  {messages.map((m, i) => (
                    <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div
                        className={`max-w-[82%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                          m.role === 'user'
                            ? 'rounded-br-sm bg-clay text-white'
                            : 'rounded-bl-sm border border-mid bg-white text-dusk'
                        }`}
                      >
                        {m.content || (lastEmpty && i === messages.length - 1 ? <TypingDots /> : '')}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-mid bg-white px-3 py-3">
                  <div className="flex items-end gap-2">
                    <textarea
                      ref={inputRef}
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault()
                          send()
                        }
                      }}
                      rows={1}
                      placeholder="Tell us about your project…"
                      className="max-h-28 flex-1 resize-none rounded-xl border border-mid bg-sand/30 px-4 py-2.5 text-sm text-dusk outline-none placeholder:text-stone/60 focus:border-clay"
                    />
                    <button
                      onClick={send}
                      disabled={busy || !input.trim()}
                      aria-label="Send"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-clay text-white transition hover:bg-clay-dark disabled:opacity-40"
                    >
                      <Send size={18} />
                    </button>
                  </div>
                  <p className="mt-2 text-center text-[0.62rem] text-stone/60">Powered by Camelback Hardscapes</p>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function RegistrationForm({ onSubmit }: { onSubmit: (e: FormEvent<HTMLFormElement>) => void }) {
  return (
    <div className="flex-1 overflow-y-auto bg-sand/40 px-5 py-6">
      <h3 className="font-display text-xl text-dusk">Let&apos;s get acquainted</h3>
      <p className="mt-1 text-sm leading-relaxed text-stone">
        Tell us a little about you so our team can follow up — then Cam will help you out and get you set up for a consultation.
      </p>
      <form onSubmit={onSubmit} className="mt-5 space-y-4">
        <RegField name="name" label="Your name" placeholder="James Anderson" required />
        <RegField name="phone" label="Phone number" type="tel" placeholder="(480) 000-0000" required />
        <RegField name="email" label="Email (optional)" type="email" placeholder="james@example.com" />
        <RegField name="address" label="Property address / area (optional)" placeholder="Scottsdale, AZ 85251" />
        <button
          type="submit"
          className="w-full rounded-xl bg-clay py-3 text-[0.72rem] uppercase tracking-[0.2em] text-white transition-colors hover:bg-clay-dark"
        >
          Start Chatting
        </button>
        <p className="text-center text-[0.62rem] leading-relaxed text-stone/70">
          We&apos;ll only use your details to help with your project. No spam, ever.
        </p>
      </form>
    </div>
  )
}

function RegField({
  name,
  label,
  placeholder,
  type = 'text',
  required,
}: {
  name: string
  label: string
  placeholder?: string
  type?: string
  required?: boolean
}) {
  return (
    <div>
      <label className="mb-1.5 block text-[0.68rem] uppercase tracking-[0.15em] text-stone">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-mid bg-white px-3.5 py-2.5 text-sm text-dusk outline-none placeholder:text-stone/50 focus:border-clay"
      />
    </div>
  )
}

function TypingDots() {
  return (
    <span className="flex items-center gap-1 py-1">
      <span className="typing-dot h-1.5 w-1.5 rounded-full bg-stone" style={{ animationDelay: '0s' }} />
      <span className="typing-dot h-1.5 w-1.5 rounded-full bg-stone" style={{ animationDelay: '0.15s' }} />
      <span className="typing-dot h-1.5 w-1.5 rounded-full bg-stone" style={{ animationDelay: '0.3s' }} />
    </span>
  )
}
