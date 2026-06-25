'use client'

import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Upload, FileText, Trash2, Loader2, Plus } from 'lucide-react'

export interface Doc {
  id: string
  title: string
  content: string
  source: string | null
  created_at: string
}

export default function KnowledgeClient({ initialDocs }: { initialDocs: Doc[] }) {
  const router = useRouter()
  const [docs, setDocs] = useState(initialDocs)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [source, setSource] = useState('manual')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const text = await file.text()
    setContent(text)
    if (!title) setTitle(file.name.replace(/\.[^.]+$/, ''))
    setSource(file.name)
  }

  async function save() {
    if (!title.trim() || !content.trim()) {
      setMsg({ kind: 'err', text: 'Title and content are required.' })
      return
    }
    setBusy(true)
    setMsg(null)
    try {
      const res = await fetch('/api/knowledge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content, source }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      setMsg({ kind: 'ok', text: `Saved — split into ${json.chunks} searchable chunk(s).` })
      setDocs((prev) => [
        { id: crypto.randomUUID(), title, content, source, created_at: new Date().toISOString() },
        ...prev,
      ])
      setTitle('')
      setContent('')
      setSource('manual')
      if (fileRef.current) fileRef.current.value = ''
      router.refresh()
    } catch (e) {
      setMsg({ kind: 'err', text: e instanceof Error ? e.message : 'Failed to save.' })
    } finally {
      setBusy(false)
    }
  }

  async function remove(id: string) {
    if (!confirm('Delete this document and its knowledge chunks?')) return
    setDocs((prev) => prev.filter((d) => d.id !== id))
    await fetch(`/api/knowledge?id=${id}`, { method: 'DELETE' })
    router.refresh()
  }

  return (
    <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
      {/* Add form */}
      <div className="rounded-xl border border-mid bg-white p-6">
        <h2 className="flex items-center gap-2 font-display text-xl text-dusk">
          <Plus size={18} className="text-clay" /> Add Business Information
        </h2>

        <label className="mt-5 block text-[0.7rem] uppercase tracking-[0.2em] text-stone">Title</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Pricing & Packages, Service Areas, FAQ"
          className="mt-2 w-full rounded-md border border-mid bg-sand/30 px-3 py-2.5 text-sm outline-none focus:border-clay"
        />

        <label className="mt-4 block text-[0.7rem] uppercase tracking-[0.2em] text-stone">Content</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={10}
          placeholder="Paste anything Jay should know — service descriptions, pricing, hours, FAQs, policies, common questions and answers…"
          className="mt-2 w-full resize-y rounded-md border border-mid bg-sand/30 px-3 py-2.5 text-sm outline-none focus:border-clay"
        />

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            onClick={() => fileRef.current?.click()}
            className="flex items-center gap-2 rounded-md border border-mid px-4 py-2.5 text-sm text-stone transition-colors hover:border-clay hover:text-clay"
          >
            <Upload size={16} /> Upload .txt / .md
          </button>
          <input ref={fileRef} type="file" accept=".txt,.md,.markdown,text/plain" onChange={onFile} className="hidden" />
          <button
            onClick={save}
            disabled={busy}
            className="ml-auto flex items-center gap-2 rounded-md bg-clay px-6 py-2.5 text-[0.72rem] uppercase tracking-[0.2em] text-white transition-colors hover:bg-clay-dark disabled:opacity-50"
          >
            {busy && <Loader2 size={15} className="animate-spin" />}
            Save to Knowledge Base
          </button>
        </div>

        {msg && (
          <p className={`mt-3 text-sm ${msg.kind === 'ok' ? 'text-green-600' : 'text-red-600'}`}>{msg.text}</p>
        )}
      </div>

      {/* List */}
      <div>
        <h2 className="mb-3 font-display text-xl text-dusk">
          Stored Documents <span className="text-base text-stone">({docs.length})</span>
        </h2>
        <div className="space-y-3">
          {docs.length === 0 && (
            <p className="rounded-xl border border-mid bg-white px-4 py-10 text-center text-sm text-stone">
              Nothing yet. Add your first document so Jay can start answering.
            </p>
          )}
          {docs.map((d) => (
            <div key={d.id} className="rounded-xl border border-mid bg-white p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="flex items-center gap-2 text-sm font-medium text-dusk">
                    <FileText size={15} className="shrink-0 text-clay" />
                    <span className="truncate">{d.title}</span>
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-stone">{d.content}</p>
                </div>
                <button
                  onClick={() => remove(d.id)}
                  aria-label="Delete"
                  className="shrink-0 rounded-md p-2 text-stone transition-colors hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
