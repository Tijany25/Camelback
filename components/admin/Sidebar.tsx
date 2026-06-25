'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState } from 'react'
import { LayoutDashboard, Users, BookOpen, MessagesSquare, LogOut, Leaf, Menu, X } from 'lucide-react'
import { createBrowserSupabase } from '@/lib/supabase/client'
import NotificationBell from './NotificationBell'

const nav = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard },
  { href: '/admin/leads', label: 'Leads', icon: Users },
  { href: '/admin/conversations', label: 'Conversations', icon: MessagesSquare },
  { href: '/admin/knowledge', label: 'Knowledge Base', icon: BookOpen },
]

export default function Sidebar({ email }: { email: string }) {
  const pathname = usePathname()
  const router = useRouter()
  const [open, setOpen] = useState(false)

  async function logout() {
    await createBrowserSupabase().auth.signOut()
    router.replace('/admin/login')
    router.refresh()
  }

  return (
    <>
      {/* Mobile top bar */}
      <div className="fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between border-b border-mid bg-white px-4 md:hidden">
        <span className="flex items-center gap-2 font-display text-lg text-dusk">
          <Leaf size={18} className="text-clay" /> Admin
        </span>
        <div className="flex items-center gap-2">
          <NotificationBell />
          <button onClick={() => setOpen((o) => !o)} aria-label="Menu" className="p-2 text-dusk">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-dusk text-white transition-transform md:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-6">
          <Link href="/admin" className="flex items-center gap-2" onClick={() => setOpen(false)}>
            <Leaf size={20} className="text-clay" />
            <span className="font-display text-lg font-bold tracking-tight">J&amp;M Landscape</span>
          </Link>
          <div className="hidden md:block">
            <NotificationBell align="left" />
          </div>
        </div>

        <nav className="flex-1 space-y-1 px-3">
          {nav.map((n) => {
            const active = pathname === n.href
            return (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                  active ? 'bg-clay text-white' : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
              >
                <n.icon size={18} />
                {n.label}
              </Link>
            )
          })}
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/60 transition-colors hover:bg-white/5 hover:text-white"
          >
            <LayoutDashboard size={18} /> View Website ↗
          </Link>
        </nav>

        <div className="border-t border-white/10 p-4">
          <p className="mb-3 truncate px-1 text-xs text-white/40">{email}</p>
          <button
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/60 transition-colors hover:bg-white/5 hover:text-white"
          >
            <LogOut size={18} /> Sign Out
          </button>
        </div>
      </aside>

      {open && <div className="fixed inset-0 z-30 bg-black/40 md:hidden" onClick={() => setOpen(false)} />}
    </>
  )
}
