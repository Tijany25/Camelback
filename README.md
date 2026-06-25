# J&M Landscape Design — Website + AI Lead-Capture Chatbot + Admin Dashboard

A luxury landscape-design marketing site (Next.js 15, App Router) with:

- 🎨 **Animated, responsive marketing site** — Framer Motion scroll reveals, parallax hero, Tailwind v4, lucide icons.
- 💬 **AI chatbot ("Jay")** — answers from your business knowledge base, captures leads conversationally (name → phone → optional email), and escalates to a human when stuck.
- 🛠 **Admin dashboard** — upload business info for the AI, view & manage leads, read chat transcripts, and get realtime notifications.
- 🆓 **100% free stack** — Supabase (DB + auth), Groq + Gemini (AI), Resend (email).

---

## 1. Prerequisites

- Node.js 20+
- Free accounts: [Supabase](https://supabase.com), [Groq](https://console.groq.com), [Google AI Studio](https://aistudio.google.com/apikey), and optionally [Resend](https://resend.com).

## 2. Install

```bash
cd jm-landscape
npm install
cp .env.example .env.local   # then fill in the values (see step 4)
```

## 3. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor → New query**, paste the contents of [`supabase-schema.sql`](./supabase-schema.sql), and **Run**. This creates all tables, the full-text search index, RLS policies, and realtime for notifications.
3. Create your admin login: **Authentication → Users → Add user** (email + password, "Auto confirm"). This is how you'll sign in to `/admin`.
4. Grab your keys from **Project Settings → API**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (keep this secret — server only)

## 4. Get AI + email keys

| Variable | Where | Notes |
|---|---|---|
| `GROQ_API_KEY` | [console.groq.com/keys](https://console.groq.com/keys) | Primary AI — free, fast Llama 3.3 70B. |
| `GEMINI_API_KEY` | [aistudio.google.com/apikey](https://aistudio.google.com/apikey) | Automatic fallback if Groq is rate-limited. |
| `RESEND_API_KEY` | [resend.com/api-keys](https://resend.com/api-keys) | Optional — emails you when the AI escalates. |
| `ADMIN_NOTIFY_EMAIL` | your inbox | Where escalation/lead emails go. |

> The site runs fine with just **one** AI key. With both, it uses Groq first and falls back to Gemini. If Resend isn't configured, email is silently skipped (dashboard notifications still work).

## 5. Run

```bash
npm run dev
```

- **Website:** http://localhost:3000
- **Admin:** http://localhost:3000/admin (redirects to login)

## 6. Feed the AI

Log into `/admin → Knowledge Base` and paste in your business info — services, pricing, service areas, FAQs, policies, hours. Each document is auto-split into searchable chunks. The more you add, the smarter Jay gets. A starter document is in [`seed-knowledge.md`](./seed-knowledge.md) — copy/paste it to get going.

---

## How the lead capture & escalation works

1. A visitor opens the chat bubble and talks to **Jay**.
2. Jay answers using your Knowledge Base, and naturally asks for their **name**, then **phone**, then **optionally email** — one at a time, never like a form.
3. Captured details appear under **Admin → Leads** automatically (also parsed from the contact form).
4. If Jay can't answer something (no info, needs a quote, frustrated visitor), it reassures the visitor, makes sure it has their contact info, and **escalates**:
   - the conversation is flagged **Needs Attention**,
   - a **dashboard notification** fires (the bell, realtime),
   - an **email** is sent to `ADMIN_NOTIFY_EMAIL` (if Resend is configured).

The escalation signal is an invisible `[[ESCALATE]]` token the model appends — it's stripped before the visitor ever sees it.

---

## Deploy (free)

Deploy to [Vercel](https://vercel.com) (free Hobby tier):

1. Push this folder to a Git repo and import it in Vercel.
2. Add every variable from `.env.example` in **Project → Settings → Environment Variables**.
3. Set `NEXT_PUBLIC_SITE_URL` to your production URL.
4. Deploy. Supabase, Groq, Gemini, and Resend all run on their free tiers.

---

## Project structure

```
app/
  page.tsx                  Marketing homepage
  api/chat/route.ts         Chatbot endpoint (streaming, lead capture, escalation)
  api/lead/route.ts         Contact-form lead endpoint
  api/knowledge/route.ts    Admin: add/delete knowledge (auth-guarded)
  admin/                    Dashboard (login, overview, leads, conversations, knowledge)
components/
  site/                     Marketing sections (Hero, Services, Portfolio, …)
  admin/                    Dashboard UI (Sidebar, NotificationBell, *Client)
  ChatWidget.tsx            Floating chat bubble
lib/
  ai/router.ts              Groq → Gemini fallback streaming
  knowledge/retrieval.ts    Full-text retrieval + system prompt
  notify.ts                 Dashboard notifications + Resend email
  supabase/                 Server / service / browser clients
supabase-schema.sql         Run this once in Supabase
```
