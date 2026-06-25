import { createServerSupabase } from '@/lib/supabase/server'
import LeadsClient, { type Lead } from '@/components/admin/LeadsClient'

export const dynamic = 'force-dynamic'

export default async function LeadsPage() {
  const supabase = await createServerSupabase()
  const { data } = await supabase
    .from('leads')
    .select('id, name, phone, email, address, service, notes, needs_attention, handled, created_at, conversation_id')
    .order('created_at', { ascending: false })

  return (
    <div className="px-5 py-20 md:px-10 md:py-10">
      <h1 className="font-display text-3xl text-dusk">Leads</h1>
      <p className="mt-1 text-sm text-stone">Captured contact details from the chatbot and contact form.</p>
      <LeadsClient initialLeads={(data as Lead[]) ?? []} />
    </div>
  )
}
