import { createServerSupabase } from '@/lib/supabase/server'
import KnowledgeClient, { type Doc } from '@/components/admin/KnowledgeClient'

export const dynamic = 'force-dynamic'

export default async function KnowledgePage() {
  const supabase = await createServerSupabase()
  const { data } = await supabase
    .from('business_docs')
    .select('id, title, content, source, created_at')
    .order('created_at', { ascending: false })

  return (
    <div className="px-5 py-20 md:px-10 md:py-10">
      <h1 className="font-display text-3xl text-dusk">Knowledge Base</h1>
      <p className="mt-1 text-sm text-stone">
        Add business information — services, pricing, FAQs, policies — so Jay can answer visitors accurately.
      </p>
      <KnowledgeClient initialDocs={(data as Doc[]) ?? []} />
    </div>
  )
}
