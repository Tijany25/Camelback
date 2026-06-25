-- ============================================================================
-- Sonoran Landscape Co. — Supabase schema (single-business)
-- Run this in Supabase Studio → SQL Editor → New query → Run.
-- ============================================================================

-- Extensions ----------------------------------------------------------------
create extension if not exists "pgcrypto";

-- ── Business documents (raw uploads the admin pastes/uploads) ───────────────
create table if not exists public.business_docs (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  content     text not null,
  source      text,                      -- e.g. file name or "manual"
  created_at  timestamptz not null default now()
);

-- ── Knowledge base (chunked text used for retrieval) ────────────────────────
create table if not exists public.knowledge_base (
  id          uuid primary key default gen_random_uuid(),
  doc_id      uuid references public.business_docs(id) on delete cascade,
  title       text not null,
  content     text not null,
  created_at  timestamptz not null default now()
);

-- Full-text search index over chunk content
create index if not exists knowledge_base_content_fts
  on public.knowledge_base
  using gin (to_tsvector('english', content));

-- ── Conversations (one per visitor chat session) ────────────────────────────
create table if not exists public.conversations (
  id             uuid primary key default gen_random_uuid(),
  visitor_id      text,
  visitor_name    text,
  visitor_phone   text,
  visitor_email   text,
  visitor_address text,
  status          text not null default 'open',  -- open | needs_attention | closed
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

-- ── Messages ────────────────────────────────────────────────────────────────
create table if not exists public.messages (
  id              uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  role            text not null,                  -- user | assistant
  content         text not null,
  created_at      timestamptz not null default now()
);
create index if not exists messages_conversation_idx on public.messages(conversation_id);

-- ── Leads (captured contact details) ────────────────────────────────────────
create table if not exists public.leads (
  id              uuid primary key default gen_random_uuid(),
  conversation_id uuid references public.conversations(id) on delete set null,
  name            text,
  phone           text,
  email           text,
  address         text,
  service         text,
  notes           text,
  needs_attention boolean not null default false, -- set when AI escalates
  handled         boolean not null default false, -- admin marks as dealt with
  created_at      timestamptz not null default now()
);
create unique index if not exists leads_conversation_unique
  on public.leads(conversation_id) where conversation_id is not null;

-- ── Notifications (dashboard bell) ──────────────────────────────────────────
create table if not exists public.notifications (
  id          uuid primary key default gen_random_uuid(),
  type        text not null,             -- lead | escalation | conversation
  title       text not null,
  body        text,
  read        boolean not null default false,
  created_at  timestamptz not null default now()
);

-- ============================================================================
-- Row Level Security
-- ----------------------------------------------------------------------------
-- The chat widget runs server-side with the SERVICE ROLE key (bypasses RLS).
-- The admin dashboard reads with the authenticated user's session.
-- So: enable RLS, allow authenticated (logged-in admin) full read/write,
-- and block anonymous browser access entirely.
-- ============================================================================
alter table public.business_docs   enable row level security;
alter table public.knowledge_base  enable row level security;
alter table public.conversations   enable row level security;
alter table public.messages        enable row level security;
alter table public.leads           enable row level security;
alter table public.notifications   enable row level security;

do $$
declare t text;
begin
  foreach t in array array[
    'business_docs','knowledge_base','conversations','messages','leads','notifications'
  ] loop
    execute format(
      'drop policy if exists "admin_all" on public.%I;', t
    );
    execute format(
      'create policy "admin_all" on public.%I for all to authenticated using (true) with check (true);', t
    );
  end loop;
end $$;

-- Realtime for the notification bell (optional but nice)
alter publication supabase_realtime add table public.notifications;
