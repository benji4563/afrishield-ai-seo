-- Visibility score funnel (/score FR, /visibility-score EN), 2026-12-08.
-- Plan: Afrishield Business Operations/04 Marketing/2026-12-07-plan-final-execution.md
-- (Track A, step A3) and 2026-12-07-funnel-opt-in-blueprint.md.
--
-- Additive only:
--   1. New nullable columns on site_leads, filled only by the score funnel.
--      Every existing form keeps writing exactly what it wrote before.
--   2. A new score_events table: one row per funnel step (view, start, result,
--      optin, whatsapp), so we can see which source and which personal outreach
--      link (lead_ref) opened the quiz, even when nobody fills the form.
--
-- Access: RLS stays on with no policies, as for every table in this project.
-- Only the service role (the site's API routes, and Ben from the dashboard)
-- reads or writes. The grants below exist because Supabase no longer
-- auto-grants Data API access on new public tables (root CLAUDE.md, rule of
-- 2026-10-30); RLS remains the security boundary.

-- 1. site_leads: score columns -------------------------------------------------

alter table public.site_leads add column if not exists score_id     uuid;
alter table public.site_leads add column if not exists score        smallint check (score between 0 and 100);
alter table public.site_leads add column if not exists answers      jsonb;
alter table public.site_leads add column if not exists segment      text check (segment in ('invisible', 'fragile', 'visible'));
alter table public.site_leads add column if not exists src          text check (src ~ '^[a-z0-9-]{1,30}$');
alter table public.site_leads add column if not exists lead_ref     text check (char_length(lead_ref) <= 120);
alter table public.site_leads add column if not exists consent      boolean;
alter table public.site_leads add column if not exists consent_at   timestamptz;
alter table public.site_leads add column if not exists lang         text check (lang in ('fr', 'en'));
alter table public.site_leads add column if not exists business_type text;
alter table public.site_leads add column if not exists city         text;
alter table public.site_leads add column if not exists need         text check (need in ('bookings', 'whatsapp', 'google', 'unsure'));
alter table public.site_leads add column if not exists timing       text check (timing in ('holidays', 'january', 'curious'));
alter table public.site_leads add column if not exists temperature  text check (temperature in ('hot', 'warm', 'cold'));
alter table public.site_leads add column if not exists campaign     text;
alter table public.site_leads add column if not exists whatsapp_opened_at timestamptz;

create unique index if not exists site_leads_score_id_key on public.site_leads (score_id) where score_id is not null;
create index if not exists site_leads_src_idx on public.site_leads (src) where src is not null;

comment on column public.site_leads.score is
  'Self-reported visibility score from /score or /visibility-score (0-100). Not an audit.';
comment on column public.site_leads.temperature is
  'Commercial opportunity, separate from the score. hot = score < 70 + timing holidays/january + WhatsApp opened; warm = two of the three; cold = the rest or score >= 70.';
comment on column public.site_leads.campaign is
  'Campaign tag, e.g. dec-2026 or core-<industry>.';

-- 2. score_events ---------------------------------------------------------------

create table if not exists public.score_events (
  id          bigint generated always as identity primary key,
  score_id    uuid not null,
  event       text not null check (event in ('view', 'start', 'result', 'optin', 'whatsapp')),
  src         text check (src ~ '^[a-z0-9-]{1,30}$'),
  lead_ref    text check (char_length(lead_ref) <= 120),
  lang        text check (lang in ('fr', 'en')),
  score       smallint check (score between 0 and 100),
  campaign    text,
  created_at  timestamptz not null default now()
);

create index if not exists score_events_score_id_idx on public.score_events (score_id);
create index if not exists score_events_lead_ref_idx on public.score_events (lead_ref) where lead_ref is not null;
create index if not exists score_events_created_at_idx on public.score_events (created_at desc);

comment on table public.score_events is
  'Funnel steps of the visibility score. No personal data: a random score_id per visit, the source, and the outreach lead_ref when the link carried one.';

alter table public.score_events enable row level security;

grant select on public.score_events to anon;
grant select, insert, update, delete on public.score_events to authenticated, service_role;

-- site_leads already exists; the grants are repeated so the new columns are
-- covered whatever the project's defaults were when the table was created.
grant select on public.site_leads to anon;
grant select, insert, update, delete on public.site_leads to authenticated, service_role;
