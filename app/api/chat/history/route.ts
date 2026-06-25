import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'

export const runtime = 'nodejs'

/**
 * Returns the message history for a conversation so a returning visitor can
 * pick up where they left off. Keyed by the unguessable conversation UUID
 * stored in the visitor's browser.
 */
export async function GET(request: NextRequest) {
  const conversationId = new URL(request.url).searchParams.get('conversationId')
  if (!conversationId) {
    return NextResponse.json({ messages: [] })
  }

  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('messages')
    .select('role, content, created_at')
    .eq('conversation_id', conversationId)
    .order('created_at', { ascending: true })

  if (error) return NextResponse.json({ messages: [] })
  return NextResponse.json({ messages: data ?? [] })
}
