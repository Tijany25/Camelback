import { Suspense } from 'react'
import { createServerSupabase } from '@/lib/supabase/server'
import ConversationsClient, { type Conversation } from '@/components/admin/ConversationsClient'

export const dynamic = 'force-dynamic'

export default async function ConversationsPage() {
  const supabase = await createServerSupabase()
  const { data } = await supabase
    .from('conversations')
    .select('id, visitor_name, visitor_phone, visitor_email, status, created_at, messages(role, content, created_at)')
    .order('created_at', { ascending: false })
    .limit(100)

  return (
    <div className="px-5 py-20 md:px-10 md:py-10">
      <h1 className="font-display text-3xl text-dusk">Conversations</h1>
      <p className="mt-1 text-sm text-stone">Full chat transcripts between visitors and Cam.</p>
      <Suspense fallback={<p className="mt-6 text-sm text-stone">Loading…</p>}>
        <ConversationsClient initial={(data as unknown as Conversation[]) ?? []} />
      </Suspense>
    </div>
  )
}
