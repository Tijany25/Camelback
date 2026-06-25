-- Run this in Supabase → SQL Editor if you set up the database BEFORE the
-- pre-chat registration feature was added. Adds the address columns.
-- (Fresh installs from supabase-schema.sql already include these.)

alter table public.conversations add column if not exists visitor_address text;
alter table public.leads         add column if not exists address text;
