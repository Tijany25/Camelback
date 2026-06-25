import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'
import { createNotification, emailAdminEscalation } from '@/lib/notify'

export const runtime = 'nodejs'

/** Public endpoint for the marketing contact form. */
export async function POST(request: NextRequest) {
  try {
    const { name, phone, email, service, notes } = await request.json()

    if (!name && !phone && !email) {
      return NextResponse.json({ error: 'Provide at least a name, phone, or email' }, { status: 400 })
    }

    const supabase = createServiceClient()
    const { error } = await supabase.from('leads').insert({
      name: name || null,
      phone: phone || null,
      email: email || null,
      service: service || null,
      notes: notes || null,
      needs_attention: true, // contact-form leads should be followed up
    })
    if (error) throw error

    createNotification('lead', 'New enquiry from the website', `${name || 'Someone'}${service ? ` · ${service}` : ''}`).catch(() => {})

    // Reuse the escalation email to alert the admin of a fresh enquiry.
    emailAdminEscalation({
      visitorName: name || null,
      visitorPhone: phone || null,
      visitorEmail: email || null,
      lastMessage: `${service ? `Interested in: ${service}. ` : ''}${notes || ''}`.trim() || 'Contact form submission',
    }).catch(() => {})

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('[lead] error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
