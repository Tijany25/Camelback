'use client'

import { useEffect, useRef, useState } from 'react'
import { Bell, AlertTriangle, UserPlus, MessageSquare } from 'lucide-react'
import { createBrowserSupabase } from '@/lib/supabase/client'

interface Notif {
  id: string
  type: string
  title: string
  body: string | null
  read: boolean
  created_at: string
}

const iconFor = (t: string) =>
  t === 'escalation' ? AlertTriangle : t === 'lead' ? UserPlus : MessageSquare

export default function NotificationBell({ align = 'right' }: { align?: 'left' | 'right' }) {
  const [items, setItems] = useState<Notif[]>([])
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const supabase = useRef(createBrowserSupabase())

  const unread = items.filter((i) => !i.read).length

  useEffect(() => {
    const sb = supabase.current
    let active = true

    sb.from('notifications')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(30)
      .then(({ data }) => {
        if (active && data) setItems(data as Notif[])
      })

    // Unique channel name per mount — avoids re-subscribing a cached channel
    // (which throws "cannot add postgres_changes callbacks after subscribe()"
    // under React Strict Mode's double-invoked effects in dev).
    const channel = sb
      .channel(`notifications-feed-${crypto.randomUUID()}`)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'notifications' }, (payload) => {
        setItems((prev) => [payload.new as Notif, ...prev].slice(0, 30))
      })
      .subscribe()

    return () => {
      active = false
      sb.removeChannel(channel)
    }
  }, [])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  async function markAllRead() {
    const unreadIds = items.filter((i) => !i.read).map((i) => i.id)
    if (!unreadIds.length) return
    setItems((prev) => prev.map((i) => ({ ...i, read: true })))
    await supabase.current.from('notifications').update({ read: true }).in('id', unreadIds)
  }

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => {
          setOpen((o) => !o)
          if (!open) markAllRead()
        }}
        aria-label="Notifications"
        className="relative rounded-full p-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
      >
        <Bell size={18} />
        {unread > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-clay px-1 text-[0.6rem] font-medium text-white">
            {unread > 9 ? '9+' : unread}
          </span>
        )}
      </button>

      {open && (
        <div
          className={`absolute top-11 z-50 w-[min(20rem,calc(100vw-2rem))] overflow-hidden rounded-lg border border-mid bg-white text-dusk shadow-xl ${
            align === 'left' ? 'left-0' : 'right-0'
          }`}
        >
          <div className="border-b border-mid px-4 py-3 text-sm font-medium">Notifications</div>
          <div className="max-h-96 overflow-y-auto">
            {items.length === 0 && <p className="px-4 py-8 text-center text-sm text-stone">No notifications yet.</p>}
            {items.map((n) => {
              const Icon = iconFor(n.type)
              return (
                <div key={n.id} className={`flex gap-3 border-b border-mid/60 px-4 py-3 ${n.read ? '' : 'bg-sand/50'}`}>
                  <Icon
                    size={16}
                    className={`mt-0.5 shrink-0 ${n.type === 'escalation' ? 'text-red-500' : 'text-clay'}`}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{n.title}</p>
                    {n.body && <p className="truncate text-xs text-stone">{n.body}</p>}
                    <p className="mt-0.5 text-[0.65rem] text-stone/70">{new Date(n.created_at).toLocaleString()}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
