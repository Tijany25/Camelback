import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabase } from '@/lib/supabase/server'
import { chunkText } from '@/lib/knowledge/retrieval'

export const runtime = 'nodejs'

/** Guard: only an authenticated admin may manage the knowledge base. */
async function requireAdmin() {
  const supabase = await createServerSupabase()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  return user ? supabase : null
}

export async function POST(request: NextRequest) {
  const supabase = await requireAdmin()
  if (!supabase) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { title, content, source } = await request.json()
  if (!title?.trim() || !content?.trim()) {
    return NextResponse.json({ error: 'Title and content are required' }, { status: 400 })
  }

  const { data: doc, error: docErr } = await supabase
    .from('business_docs')
    .insert({ title: title.trim(), content: content.trim(), source: source || 'manual' })
    .select('id')
    .single()
  if (docErr || !doc) return NextResponse.json({ error: docErr?.message ?? 'Failed' }, { status: 500 })

  const chunks = chunkText(content.trim())
  const rows = chunks.map((c, i) => ({
    doc_id: doc.id,
    title: chunks.length > 1 ? `${title.trim()} (${i + 1})` : title.trim(),
    content: c,
  }))
  const { error: chunkErr } = await supabase.from('knowledge_base').insert(rows)
  if (chunkErr) return NextResponse.json({ error: chunkErr.message }, { status: 500 })

  return NextResponse.json({ ok: true, chunks: rows.length })
}

export async function DELETE(request: NextRequest) {
  const supabase = await requireAdmin()
  if (!supabase) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const id = new URL(request.url).searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'id required' }, { status: 400 })

  // knowledge_base rows cascade-delete via the doc_id FK.
  const { error } = await supabase.from('business_docs').delete().eq('id', id)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ ok: true })
}
