import Link from 'next/link'
import { Users, AlertTriangle, MessagesSquare, BookOpen, ArrowRight } from 'lucide-react'
import { createServerSupabase } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'

export default async function OverviewPage() {
  const supabase = await createServerSupabase()

  const [leads, attention, convos, docs, recentLeads] = await Promise.all([
    supabase.from('leads').select('id', { count: 'exact', head: true }),
    supabase.from('leads').select('id', { count: 'exact', head: true }).eq('needs_attention', true).eq('handled', false),
    supabase.from('conversations').select('id', { count: 'exact', head: true }),
    supabase.from('business_docs').select('id', { count: 'exact', head: true }),
    supabase.from('leads').select('id, name, phone, email, service, needs_attention, created_at').order('created_at', { ascending: false }).limit(5),
  ])

  const stats = [
    { label: 'Total Leads', value: leads.count ?? 0, icon: Users, href: '/admin/leads' },
    { label: 'Needs Attention', value: attention.count ?? 0, icon: AlertTriangle, href: '/admin/leads', alert: true },
    { label: 'Conversations', value: convos.count ?? 0, icon: MessagesSquare, href: '/admin/conversations' },
    { label: 'Knowledge Docs', value: docs.count ?? 0, icon: BookOpen, href: '/admin/knowledge' },
  ]

  return (
    <div className="px-5 py-20 md:px-10 md:py-10">
      <h1 className="font-display text-3xl text-dusk">Dashboard</h1>
      <p className="mt-1 text-sm text-stone">Welcome back. Here&apos;s what&apos;s happening with your leads.</p>

      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className={`rounded-xl border bg-white p-5 transition-shadow hover:shadow-md ${
              s.alert && s.value > 0 ? 'border-red-200' : 'border-mid'
            }`}
          >
            <s.icon size={20} className={s.alert && s.value > 0 ? 'text-red-500' : 'text-clay'} />
            <p className="mt-3 font-display text-3xl text-dusk">{s.value}</p>
            <p className="text-xs uppercase tracking-wider text-stone">{s.label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-10 rounded-xl border border-mid bg-white">
        <div className="flex items-center justify-between border-b border-mid px-5 py-4">
          <h2 className="font-display text-xl text-dusk">Recent Leads</h2>
          <Link href="/admin/leads" className="flex items-center gap-1 text-xs uppercase tracking-wider text-clay">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="divide-y divide-mid/60">
          {(recentLeads.data ?? []).length === 0 && (
            <p className="px-5 py-10 text-center text-sm text-stone">No leads yet. They&apos;ll appear here as visitors chat or submit the form.</p>
          )}
          {(recentLeads.data ?? []).map((l) => (
            <div key={l.id} className="flex items-center justify-between px-5 py-3.5">
              <div>
                <p className="text-sm font-medium text-dusk">{l.name || 'Unnamed lead'}</p>
                <p className="text-xs text-stone">
                  {[l.phone, l.email, l.service].filter(Boolean).join(' · ') || '—'}
                </p>
              </div>
              {l.needs_attention && (
                <span className="rounded-full bg-red-50 px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-wider text-red-600">
                  Follow up
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
