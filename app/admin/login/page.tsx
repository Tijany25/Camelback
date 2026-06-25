'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { Leaf, Loader2 } from 'lucide-react'
import { createBrowserSupabase } from '@/lib/supabase/client'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const supabase = createBrowserSupabase()
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }
    router.replace('/admin')
    router.refresh()
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-sand px-6">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-clay text-white">
            <Leaf size={26} />
          </span>
          <h1 className="font-display text-2xl text-dusk">Admin Dashboard</h1>
          <p className="mt-1 text-[0.7rem] uppercase tracking-[0.2em] text-stone">Camelback Hardscapes</p>
        </div>
        <form onSubmit={onSubmit} className="space-y-5 rounded-lg border border-mid bg-white p-8 shadow-sm">
          <div>
            <label className="mb-2 block text-[0.7rem] uppercase tracking-[0.2em] text-stone">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md border border-mid bg-sand/30 px-3 py-2.5 text-sm text-dusk outline-none focus:border-clay"
            />
          </div>
          <div>
            <label className="mb-2 block text-[0.7rem] uppercase tracking-[0.2em] text-stone">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-md border border-mid bg-sand/30 px-3 py-2.5 text-sm text-dusk outline-none focus:border-clay"
            />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-clay py-3 text-[0.72rem] uppercase tracking-[0.2em] text-white transition-colors hover:bg-clay-dark disabled:opacity-50"
          >
            {loading && <Loader2 size={16} className="animate-spin" />}
            Sign In
          </button>
        </form>
        <p className="mt-4 text-center text-xs text-stone">
          Create your admin account in Supabase → Authentication → Users.
        </p>
      </div>
    </div>
  )
}
