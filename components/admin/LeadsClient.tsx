'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Phone, Mail, Check, AlertTriangle, MessageSquare } from 'lucide-react'
import { createBrowserSupabase } from '@/lib/supabase/client'

export interface Lead {
  id: string
  name: string | null
  phone: string | null
  email: string | null
  address: string | null
  service: string | null
  notes: string | null
  needs_attention: boolean
  handled: boolean
  created_at: string
  conversation_id: string | null
}

type Filter = 'all' | 'attention' | 'handled'

export default function LeadsClient({ initialLeads }: { initialLeads: Lead[] }) {
  const [leads, setLeads] = useState(initialLeads)
  const [filter, setFilter] = useState<Filter>('all')
  const supabase = createBrowserSupabase()

  async function toggleHandled(lead: Lead) {
    const handled = !lead.handled
    setLeads((prev) => prev.map((l) => (l.id === lead.id ? { ...l, handled } : l)))
    await supabase.from('leads').update({ handled }).eq('id', lead.id)
  }

  const filtered = leads.filter((l) =>
    filter === 'attention' ? l.needs_attention && !l.handled : filter === 'handled' ? l.handled : true
  )

  const counts = {
    all: leads.length,
    attention: leads.filter((l) => l.needs_attention && !l.handled).length,
    handled: leads.filter((l) => l.handled).length,
  }

  return (
    <>
      <div className="mt-6 flex gap-2">
        {(['all', 'attention', 'handled'] as Filter[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-1.5 text-xs uppercase tracking-wider transition-colors ${
              filter === f ? 'bg-clay text-white' : 'bg-white text-stone hover:bg-mid/50'
            }`}
          >
            {f === 'attention' ? 'Needs Attention' : f} ({counts[f]})
          </button>
        ))}
      </div>

      <div className="mt-5 space-y-3">
        {filtered.length === 0 && (
          <p className="rounded-xl border border-mid bg-white px-5 py-12 text-center text-sm text-stone">
            No leads in this view yet.
          </p>
        )}
        {filtered.map((l) => (
          <div
            key={l.id}
            className={`rounded-xl border bg-white p-5 ${
              l.needs_attention && !l.handled ? 'border-red-200' : 'border-mid'
            } ${l.handled ? 'opacity-60' : ''}`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-lg text-dusk">{l.name || 'Unnamed lead'}</h3>
                  {l.needs_attention && !l.handled && (
                    <span className="flex items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-[0.62rem] font-medium uppercase tracking-wider text-red-600">
                      <AlertTriangle size={11} /> Follow up
                    </span>
                  )}
                </div>
                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-stone">
                  {l.phone && (
                    <a href={`tel:${l.phone}`} className="flex items-center gap-1.5 hover:text-clay">
                      <Phone size={14} /> {l.phone}
                    </a>
                  )}
                  {l.email && (
                    <a href={`mailto:${l.email}`} className="flex items-center gap-1.5 hover:text-clay">
                      <Mail size={14} /> {l.email}
                    </a>
                  )}
                </div>
                {l.address && <p className="mt-2 text-xs text-stone">Property: <span className="text-dusk">{l.address}</span></p>}
                {l.service && <p className="mt-1 text-xs text-stone">Interested in: <span className="text-dusk">{l.service}</span></p>}
                {l.notes && <p className="mt-1 text-xs italic text-stone">{l.notes}</p>}
                <p className="mt-2 text-[0.65rem] text-stone/60">{new Date(l.created_at).toLocaleString()}</p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {l.conversation_id && (
                  <Link
                    href={`/admin/conversations?c=${l.conversation_id}`}
                    className="flex items-center gap-1.5 rounded-lg border border-mid px-3 py-2 text-xs text-stone transition-colors hover:border-clay hover:text-clay"
                  >
                    <MessageSquare size={14} /> Chat
                  </Link>
                )}
                <button
                  onClick={() => toggleHandled(l)}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs transition-colors ${
                    l.handled ? 'bg-mid/50 text-stone hover:bg-mid' : 'bg-clay text-white hover:bg-clay-dark'
                  }`}
                >
                  <Check size={14} /> {l.handled ? 'Handled' : 'Mark handled'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
