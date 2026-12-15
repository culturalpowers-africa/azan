-- Azan platform database blueprint (PostgreSQL) — NOT connected to the live site.
-- Created from docs/AZAN-PLATFORM-PLAN.md §5–6. Adopt with Drizzle ORM in Phase 3.
-- No credentials, prices or practitioner records exist until the owner supplies
-- and verifies them; seeded rows must wait for those approvals.

create extension if not exists "pgcrypto";

-- §2/§5 service catalogue (the live site's 14 services become rows of this table)
create table services (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,                 -- e.g. 'dreams', 'love-clarity'
  title text not null,
  division text not null,                    -- one of the six platform divisions
  summary text not null,
  purpose text not null,
  suitable_for text not null,
  includes jsonb not null default '[]',
  duration_minutes int,                      -- null until owner-confirmed
  price_cents int,                           -- null until owner-approved price exists
  currency text default 'ZAR',
  delivery_modes text[] not null default '{}', -- online / in-person, owner-confirmed
  booking_terms text,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- §8/Phase 4 verified practitioner network (profiles publish only after verification)
create table practitioners (
  id uuid primary key default gen_random_uuid(),
  display_name text,                         -- null until verified + consented for publication
  photo_key text,                            -- Cloudflare R2 object key, only with consent
  qualifications_verified boolean not null default false,
  verification_notes text,
  languages text[] not null default '{}',
  delivery_modes text[] not null default '{}',
  profile_status text not null default 'verification_pending'
    check (profile_status in ('verification_pending', 'verified_unpublished', 'published', 'suspended')),
  created_at timestamptz not null default now()
);

create table practitioner_services (
  practitioner_id uuid references practitioners(id) on delete cascade,
  service_id uuid references services(id) on delete cascade,
  primary key (practitioner_id, service_id)
);

create table practitioner_availability (
  id uuid primary key default gen_random_uuid(),
  practitioner_id uuid references practitioners(id) on delete cascade,
  weekday int not null check (weekday between 0 and 6),
  start_time time not null,
  end_time time not null,
  time_zone text not null default 'Africa/Johannesburg'
);

-- §4/§5 customer accounts (managed auth with MFA is the identity provider;
-- this table only mirrors the subject id + POPIA consent records)
create table customers (
  id uuid primary key default gen_random_uuid(),
  auth_subject text unique not null,         -- managed-auth user id (MFA enforced by provider)
  email text,
  display_name text,
  preferred_time_zone text default 'Africa/Johannesburg',
  created_at timestamptz not null default now()
);

create table consents (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references customers(id) on delete cascade,
  purpose text not null,                     -- booking, journal-sync, marketing (separate!)
  granted boolean not null,
  granted_at timestamptz not null default now(),
  withdrawn_at timestamptz
);

-- §5 booking infrastructure (WhatsApp enquiries become rows once the API exists)
create table bookings (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references customers(id),
  service_id uuid references services(id),
  practitioner_id uuid references practitioners(id),
  status text not null default 'enquiry'
    check (status in ('enquiry', 'confirmed', 'completed', 'cancelled', 'refunded')),
  delivery_mode text check (delivery_mode in ('online', 'in-person')),
  starts_at timestamptz,
  time_zone text default 'Africa/Johannesburg',
  price_cents_snapshot int,                  -- agreed price at confirmation
  cancellation_terms_snapshot text,
  reminder_sent_at timestamptz,
  created_at timestamptz not null default now()
);

create table payments (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid references bookings(id),
  provider text not null,                    -- filled when a merchant account exists
  provider_payment_id text unique,
  amount_cents int not null,
  currency text not null default 'ZAR',
  status text not null check (status in ('pending', 'paid', 'failed', 'refunded')),
  receipt_key text,                          -- R2 object key for the receipt PDF
  created_at timestamptz not null default now()
);

-- §3 cultural knowledge system (entries publish only with sources + reviewer)
create table culture_entries (
  slug text primary key,
  people text[] not null,
  country text not null,
  region text not null,
  languages text[] not null default '{}',
  alternate_names text[] not null default '{}',
  subject text not null,
  history text not null,
  contributor text not null,
  cultural_reviewer text not null,
  sensitivity text not null default 'public'
    check (sensitivity in ('public', 'context-required', 'restricted')),
  reviewed_at date not null,
  created_at timestamptz not null default now()
);
-- sensitivity='restricted' rows are excluded from every public query/API response.

create table culture_sources (
  entry_slug text references culture_entries(slug) on delete cascade,
  citation text not null,
  url text,
  primary key (entry_slug, citation)
);

create table culture_corrections (
  id uuid primary key default gen_random_uuid(),
  entry_slug text references culture_entries(slug) on delete cascade,
  corrected_on date not null,
  note text not null
);

-- §4 learning platform + §1 community
create table learning_items (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('course', 'workshop', 'interview', 'article', 'material')),
  title text not null,
  audience text,
  format text,
  media_key text,                            -- R2 object key
  price_cents int,                           -- null until approved & published
  status text not null default 'in_development'
    check (status in ('in_development', 'published', 'archived')),
  created_at timestamptz not null default now()
);

create table media_assets (
  object_key text primary key,               -- Cloudflare R2 key
  kind text not null check (kind in ('image', 'document', 'audio', 'video', 'receipt')),
  license_note text not null,                -- owned/licensed record (see docs/asset-register.md)
  created_at timestamptz not null default now()
);

-- monitoring/audit (§6): who changed what, including financial actions
create table audit_log (
  id bigserial primary key,
  actor text not null,                       -- admin user id or 'system'
  action text not null,
  entity text not null,
  entity_id text,
  detail jsonb,
  created_at timestamptz not null default now()
);

create index bookings_customer_idx on bookings(customer_id, starts_at);
create index culture_region_idx on culture_entries(region);
create index services_status_idx on services(status);

-- =====================================================================
-- v1.10.0 live addendum (Supabase project "azan", migration azan_platform_schema)
-- The tables below are LIVE. services gained problem + image_key columns;
-- bookings gained service_slug + guest_name (guest enquiries have no account).
-- =====================================================================
alter table services add column if not exists problem text;
alter table services add column if not exists image_key text not null default 'ancestors';

create table if not exists journal_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null default 'dream' check (kind in ('dream','journal')),
  mood text,
  body text not null,
  entry_date timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists guides (
  slug text primary key,
  kind text not null check (kind in ('practice','problem')),
  title text not null,
  division text not null,
  summary text not null,
  steps jsonb not null default '[]',
  prompts jsonb not null default '[]',
  cultural_context text,
  sensitivity text not null default 'public' check (sensitivity in ('public','context-required','restricted')),
  image_key text not null default 'gathering',
  status text not null default 'published',
  created_at timestamptz not null default now()
);

alter table profiles enable row level security;
alter table journal_entries enable row level security;
alter table guides enable row level security;
-- Owner-only policies for journal/profiles and public-read for guides/services
-- are documented in docs/SUPABASE.md (they match the live migration).

-- v1.11 live addition: favourites (migration add_favourites_table)
create table if not exists favourites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  service_slug text not null,
  created_at timestamptz not null default now(),
  unique (user_id, service_slug)
);
