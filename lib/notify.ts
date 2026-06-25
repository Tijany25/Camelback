import { createServiceClient } from '@/lib/supabase/server'

/** Insert a dashboard notification (the bell). Fire-and-forget safe. */
export async function createNotification(
  type: 'lead' | 'escalation' | 'conversation',
  title: string,
  body?: string
): Promise<void> {
  try {
    const supabase = createServiceClient()
    await supabase.from('notifications').insert({ type, title, body: body ?? null })
  } catch (err) {
    console.error('[notify] insert failed:', err)
  }
}

interface EscalationEmailData {
  visitorName: string | null
  visitorPhone: string | null
  visitorEmail: string | null
  lastMessage: string
}

/**
 * Email the admin via Resend when the AI escalates. No-ops gracefully if
 * Resend isn't configured, so the rest of the flow never breaks.
 */
export async function emailAdminEscalation(data: EscalationEmailData): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.ADMIN_NOTIFY_EMAIL
  const from = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev'
  if (!apiKey || !to) return

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || ''
  const html = `
    <div style="font-family:system-ui,sans-serif;max-width:520px;margin:0 auto;color:#2C2418">
      <h2 style="font-weight:500;color:#B5855A">A visitor needs your attention</h2>
      <p>Jay (the website assistant) couldn't fully help a visitor and has flagged this conversation for follow-up.</p>
      <table style="width:100%;border-collapse:collapse;margin:16px 0">
        <tr><td style="padding:6px 0;color:#7A6E62">Name</td><td style="padding:6px 0;font-weight:500">${esc(data.visitorName) || '—'}</td></tr>
        <tr><td style="padding:6px 0;color:#7A6E62">Phone</td><td style="padding:6px 0;font-weight:500">${esc(data.visitorPhone) || '—'}</td></tr>
        <tr><td style="padding:6px 0;color:#7A6E62">Email</td><td style="padding:6px 0;font-weight:500">${esc(data.visitorEmail) || '—'}</td></tr>
      </table>
      <p style="color:#7A6E62;margin-bottom:4px">Their last message:</p>
      <blockquote style="border-left:3px solid #B5855A;margin:0;padding:8px 16px;background:#F0EBE1">${esc(data.lastMessage)}</blockquote>
      ${siteUrl ? `<p style="margin-top:24px"><a href="${siteUrl}/admin/leads" style="background:#B5855A;color:#fff;padding:12px 24px;text-decoration:none;border-radius:4px">View in dashboard</a></p>` : ''}
    </div>`

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: `J&M Landscape Design <${from}>`,
        to: [to],
        subject: '🌵 New lead needs follow-up — J&M Landscape Design',
        html,
      }),
    })
    if (!res.ok) console.error('[notify] Resend failed:', await res.text())
  } catch (err) {
    console.error('[notify] Resend error:', err)
  }
}

function esc(s: string | null): string {
  if (!s) return ''
  return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!))
}
