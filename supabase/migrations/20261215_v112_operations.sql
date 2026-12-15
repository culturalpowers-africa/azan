create table if not exists public.user_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'customer' check (role in ('customer','practitioner','support','content_editor','booking_admin','finance_admin','practitioner_manager','business_manager','super_admin')),
  granted_by uuid references auth.users(id) on delete set null,
  granted_at timestamptz not null default now()
);
alter table public.user_roles enable row level security;
create policy "owner read own role" on public.user_roles for select to authenticated using (user_id = auth.uid());
create policy "admins manage roles" on public.user_roles for all to authenticated using (exists (select 1 from public.user_roles r where r.user_id = auth.uid() and r.role in ('super_admin','business_manager'))) with check (exists (select 1 from public.user_roles r where r.user_id = auth.uid() and r.role in ('super_admin','business_manager')));

create or replace function public.has_any_role(roles text[]) returns boolean language sql stable security definer set search_path = public as $$ select exists (select 1 from public.user_roles where user_id = auth.uid() and role = any (roles)); $$;
create or replace function public.current_app_role() returns text language sql stable security definer set search_path = public as $$ select coalesce((select role from public.user_roles where user_id = auth.uid()), 'customer'); $$;

alter table public.profiles add column if not exists email text;
alter table public.profiles add column if not exists phone text;
alter table public.profiles add column if not exists marketing_consent boolean not null default false;
alter table public.profiles add column if not exists deletion_requested_at timestamptz;
update public.profiles p set email = u.email from auth.users u where u.id = p.id and p.email is null;
create policy "staff read profiles" on public.profiles for select to authenticated using (public.has_any_role(array['super_admin','business_manager','support','booking_admin']));

create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$ begin
  insert into public.profiles (id, email, display_name) values (new.id, new.email, coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name')) on conflict (id) do nothing;
  insert into public.user_roles (user_id, role) values (new.id, 'customer') on conflict (user_id) do nothing;
  return new; end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();
insert into public.profiles (id, email) select id, email from auth.users on conflict (id) do update set email = excluded.email where public.profiles.email is null;
insert into public.user_roles (user_id, role) select id, 'customer' from auth.users on conflict (user_id) do nothing;

alter table public.services add column if not exists catalogue_group text;
alter table public.services add column if not exists record_type text not null default 'pathway' check (record_type in ('defined_service','pathway'));
alter table public.services add column if not exists availability_status text not null default 'available' check (availability_status in ('available','coming_soon','in_development','unavailable'));
alter table public.services add column if not exists definition_status text not null default 'approved' check (definition_status in ('draft','review','approved'));
alter table public.services add column if not exists receives jsonb not null default '[]'::jsonb;
alter table public.services add column if not exists preparation text;
alter table public.services add column if not exists limitations jsonb not null default '[]'::jsonb;
alter table public.services add column if not exists faqs jsonb not null default '[]'::jsonb;
alter table public.services add column if not exists method text;
alter table public.services add column if not exists consent_requirements text;
alter table public.services add column if not exists followup_procedure text;
alter table public.services add column if not exists cancellation_terms text;
alter table public.services add column if not exists feedback_process text;
alter table public.services add column if not exists practitioner_requirements text;
create policy "admins manage services" on public.services for all to authenticated using (public.has_any_role(array['super_admin','business_manager','content_editor'])) with check (public.has_any_role(array['super_admin','business_manager','content_editor']));
create policy "admins manage guides" on public.guides for all to authenticated using (public.has_any_role(array['super_admin','business_manager','content_editor'])) with check (public.has_any_role(array['super_admin','business_manager','content_editor']));
create policy "admins manage learning" on public.learning_items for all to authenticated using (public.has_any_role(array['super_admin','business_manager','content_editor'])) with check (public.has_any_role(array['super_admin','business_manager','content_editor']));

alter table public.practitioners add column if not exists user_id uuid references auth.users(id) on delete set null;
alter table public.practitioners add column if not exists email text;
alter table public.practitioners add column if not exists bio text;
alter table public.practitioners add column if not exists tradition text;
alter table public.practitioners add column if not exists experience_years integer;
alter table public.practitioners add column if not exists training text;
alter table public.practitioners add column if not exists region text;
alter table public.practitioners add column if not exists methods text[] not null default '{}';
alter table public.practitioners add column if not exists public_consent boolean not null default false;
alter table public.practitioners add column if not exists verification_due_at date;
alter table public.practitioners add column if not exists suspended_reason text;
alter table public.practitioners add column if not exists approved_at timestamptz;
create unique index if not exists practitioners_user_key on public.practitioners (user_id) where user_id is not null;
create unique index if not exists practitioners_email_key on public.practitioners (lower(email)) where email is not null;
drop policy if exists "public read published practitioners" on public.practitioners;
create policy "public read published practitioners" on public.practitioners for select to anon, authenticated using (profile_status = 'published' and public_consent = true);
create policy "practitioner own application" on public.practitioners for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "admins manage practitioners" on public.practitioners for all to authenticated using (public.has_any_role(array['super_admin','business_manager','practitioner_manager'])) with check (public.has_any_role(array['super_admin','business_manager','practitioner_manager']));

alter table public.bookings drop constraint if exists bookings_status_check;
alter table public.bookings add constraint bookings_status_check check (status in ('enquiry','pending','awaiting_confirmation','confirmed','rescheduled','cancel_requested','completed','cancelled','refund_pending','refunded','no_show'));
alter table public.bookings add column if not exists preferred_date date;
alter table public.bookings add column if not exists preferred_time text;
alter table public.bookings add column if not exists practitioner_preference text;
alter table public.bookings add column if not exists consent_granted boolean not null default false;
alter table public.bookings add column if not exists confirmed_at timestamptz;
alter table public.bookings add column if not exists completed_at timestamptz;
alter table public.bookings add column if not exists cancelled_at timestamptz;
alter table public.bookings add column if not exists reschedule_requested_at timestamptz;
create unique index if not exists bookings_no_double_confirm on public.bookings (practitioner_id, starts_at) where status = 'confirmed' and practitioner_id is not null and starts_at is not null;
create policy "admins manage bookings" on public.bookings for all to authenticated using (public.has_any_role(array['super_admin','business_manager','booking_admin'])) with check (public.has_any_role(array['super_admin','business_manager','booking_admin']));
create policy "assigned practitioner read bookings" on public.bookings for select to authenticated using (exists (select 1 from public.practitioners p where p.user_id = auth.uid() and p.id = practitioner_id));
create policy "assigned practitioner update bookings" on public.bookings for update to authenticated using (exists (select 1 from public.practitioners p where p.user_id = auth.uid() and p.id = practitioner_id)) with check (exists (select 1 from public.practitioners p where p.user_id = auth.uid() and p.id = practitioner_id));
create or replace function public.guard_booking_update() returns trigger language plpgsql security definer set search_path = public as $$ declare r text; is_assigned boolean; begin
  if auth.uid() is null then return new; end if;
  select role into r from public.user_roles where user_id = auth.uid();
  if r in ('super_admin','business_manager','booking_admin') then return new; end if;
  if new.customer_id is distinct from old.customer_id or new.service_slug is distinct from old.service_slug then raise exception 'booking ownership cannot be changed'; end if;
  if auth.uid() = old.customer_id then
    if new.practitioner_id is distinct from old.practitioner_id or new.starts_at is distinct from old.starts_at or new.price_cents_snapshot is distinct from old.price_cents_snapshot then raise exception 'only Azan admin can assign practitioner, time or price'; end if;
    if new.status is distinct from old.status and new.status not in ('cancel_requested','cancelled') then raise exception 'customers may only request cancellation'; end if;
    return new;
  end if;
  select exists (select 1 from public.practitioners p where p.user_id = auth.uid() and p.id = old.practitioner_id) into is_assigned;
  if is_assigned then
    if new.status is distinct from old.status and new.status not in ('awaiting_confirmation','confirmed','rescheduled','completed','no_show') then raise exception 'practitioner status not allowed'; end if;
    return new;
  end if;
  raise exception 'not allowed to update this booking';
end; $$;
drop trigger if exists guard_booking_update on public.bookings;
create trigger guard_booking_update before update on public.bookings for each row execute function public.guard_booking_update();

alter table public.journal_entries add column if not exists client_id text;
create unique index if not exists journal_entries_user_client_key on public.journal_entries (user_id, client_id) where client_id is not null;

create table if not exists public.practitioner_availability (
  id uuid primary key default gen_random_uuid(),
  practitioner_id uuid not null references public.practitioners(id) on delete cascade,
  weekday integer not null check (weekday between 0 and 6),
  start_time time not null, end_time time not null,
  time_zone text not null default 'Africa/Johannesburg',
  is_active boolean not null default true,
  effective_from date, effective_to date,
  created_at timestamptz not null default now(),
  constraint availability_time_order check (end_time > start_time)
);
alter table public.practitioner_availability enable row level security;
grant all on public.practitioner_availability to authenticated;
grant select on public.practitioner_availability to anon;
create policy "public read published availability" on public.practitioner_availability for select to anon, authenticated using (is_active and exists (select 1 from public.practitioners p where p.id = practitioner_id and p.profile_status = 'published' and p.public_consent = true));
create policy "practitioner own availability" on public.practitioner_availability for all to authenticated using (exists (select 1 from public.practitioners p where p.user_id = auth.uid() and p.id = practitioner_id)) with check (exists (select 1 from public.practitioners p where p.user_id = auth.uid() and p.id = practitioner_id));
create policy "admins manage availability" on public.practitioner_availability for all to authenticated using (public.has_any_role(array['super_admin','business_manager','practitioner_manager','booking_admin'])) with check (public.has_any_role(array['super_admin','business_manager','practitioner_manager','booking_admin']));

create table if not exists public.support_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  contact_email text, contact_name text,
  kind text not null default 'support' check (kind in ('support','feedback','complaint','privacy','deletion','safeguarding')),
  subject text not null, message text not null,
  status text not null default 'open' check (status in ('open','in_progress','resolved','closed')),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
alter table public.support_requests enable row level security;
grant all on public.support_requests to authenticated;
grant insert on public.support_requests to anon;
create policy "guest can open support request" on public.support_requests for insert to anon, authenticated with check (user_id is null or user_id = auth.uid());
create policy "owner read own support" on public.support_requests for select to authenticated using (user_id = auth.uid());
create policy "staff manage support" on public.support_requests for all to authenticated using (public.has_any_role(array['super_admin','business_manager','support','booking_admin'])) with check (public.has_any_role(array['super_admin','business_manager','support','booking_admin']));
create index if not exists support_requests_status_idx on public.support_requests (status, created_at desc);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  practitioner_id uuid references public.practitioners(id) on delete set null,
  service_slug text,
  rating integer not null check (rating between 1 and 5),
  comment text not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected','hidden')),
  created_at timestamptz not null default now(), moderated_by uuid references auth.users(id) on delete set null, moderated_at timestamptz
);
alter table public.reviews enable row level security;
grant all on public.reviews to authenticated;
grant select on public.reviews to anon;
create policy "public read approved reviews" on public.reviews for select to anon, authenticated using (status = 'approved');
create policy "owner manage own reviews" on public.reviews for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid() and status = 'pending');
create policy "staff moderate reviews" on public.reviews for all to authenticated using (public.has_any_role(array['super_admin','business_manager','support'])) with check (public.has_any_role(array['super_admin','business_manager','support']));

create table if not exists public.session_notes (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  practitioner_id uuid references public.practitioners(id) on delete set null,
  author_id uuid not null references auth.users(id) on delete cascade,
  private_notes text not null,
  safety_concern boolean not null default false,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
alter table public.session_notes enable row level security;
grant all on public.session_notes to authenticated;
create policy "assigned practitioner session notes" on public.session_notes for all to authenticated using (exists (select 1 from public.practitioners p where p.user_id = auth.uid() and p.id = practitioner_id) or author_id = auth.uid()) with check (exists (select 1 from public.practitioners p where p.user_id = auth.uid() and p.id = practitioner_id) or author_id = auth.uid());
create policy "admins read session notes" on public.session_notes for select to authenticated using (public.has_any_role(array['super_admin','business_manager','practitioner_manager']));

create table if not exists public.consultation_summaries (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  customer_id uuid not null references public.profiles(id) on delete cascade,
  practitioner_id uuid references public.practitioners(id) on delete set null,
  author_id uuid not null references auth.users(id) on delete cascade,
  summary text not null,
  follow_up_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.consultation_summaries enable row level security;
grant all on public.consultation_summaries to authenticated;
create policy "customer read own summaries" on public.consultation_summaries for select to authenticated using (customer_id = auth.uid());
create policy "practitioner write summaries" on public.consultation_summaries for insert to authenticated with check (exists (select 1 from public.practitioners p where p.user_id = auth.uid() and p.id = practitioner_id));
create policy "practitioner update summaries" on public.consultation_summaries for update to authenticated using (exists (select 1 from public.practitioners p where p.user_id = auth.uid() and p.id = practitioner_id)) with check (exists (select 1 from public.practitioners p where p.user_id = auth.uid() and p.id = practitioner_id));
create policy "admins read summaries" on public.consultation_summaries for select to authenticated using (public.has_any_role(array['super_admin','business_manager','practitioner_manager','support']));

create policy "actors insert own audit" on public.audit_log for insert to authenticated with check (actor = auth.uid()::text);
create policy "admins read audit" on public.audit_log for select to authenticated using (public.has_any_role(array['super_admin','business_manager']));
create policy "staff read consents" on public.consents for select to authenticated using (public.has_any_role(array['super_admin','business_manager','support','practitioner_manager']));

alter table public.payments add column if not exists receipt_number text;
alter table public.payments add column if not exists practitioner_compensation_cents integer;
alter table public.payments add column if not exists platform_fee_cents integer;
create policy "finance read payments" on public.payments for select to authenticated using (public.has_any_role(array['super_admin','business_manager','finance_admin']));
create policy "finance manage payments" on public.payments for all to authenticated using (public.has_any_role(array['super_admin','finance_admin'])) with check (public.has_any_role(array['super_admin','finance_admin']));

-- ============================================================
-- SECTION 8 (applied live): standard definition fill for the 80-service catalogue
-- Sets method / consent_requirements / followup_procedure /
-- cancellation_terms / feedback_process / practitioner_requirements
-- defaults on all record_type='defined_service' rows where method is null.
-- Seed: 66 additional defined services (sort_order 1000-1065) plus the 14
-- signature services tagged record_type='defined_service' with catalogue_group.
-- ============================================================

-- ============================================================
-- SECTION 9 (applied live 15 Dec 2026, v1.13): storage + schema additions
-- ============================================================
alter table public.culture_entries add column if not exists sources text[] not null default '{}';
alter table public.culture_entries add column if not exists corrections jsonb not null default '[]'::jsonb;
alter table public.culture_entries add column if not exists review_status text not null default 'educational_overview';
alter table public.practitioners add column if not exists document_paths jsonb not null default '[]'::jsonb;
insert into storage.buckets (id,name,public) values ('practitioner-documents','practitioner-documents',false)
  on conflict (id) do nothing;
drop policy if exists "practitioner documents owner read" on storage.objects;
drop policy if exists "practitioner documents owner insert" on storage.objects;
drop policy if exists "practitioner documents owner update" on storage.objects;
drop policy if exists "practitioner documents owner delete" on storage.objects;
create policy "practitioner documents owner read" on storage.objects for select to authenticated
  using (bucket_id = 'practitioner-documents' and ((storage.foldername(name))[1] = auth.uid()::text
    or public.has_any_role(array['super_admin','practitioner_manager'])));
create policy "practitioner documents owner insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'practitioner-documents' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "practitioner documents owner update" on storage.objects for update to authenticated
  using (bucket_id = 'practitioner-documents' and ((storage.foldername(name))[1] = auth.uid()::text
    or public.has_any_role(array['super_admin','practitioner_manager'])))
  with check (bucket_id = 'practitioner-documents' and ((storage.foldername(name))[1] = auth.uid()::text
    or public.has_any_role(array['super_admin','practitioner_manager'])));
create policy "practitioner documents owner delete" on storage.objects for delete to authenticated
  using (bucket_id = 'practitioner-documents' and ((storage.foldername(name))[1] = auth.uid()::text
    or public.has_any_role(array['super_admin','practitioner_manager'])));
-- Seed data (live): 6 learning_items articles (total 12); 8 culture_entries
-- Tier-1 overviews (sources cited; see docs/CULTURE-LIBRARY.md). Site renders
-- the in-repo cultureEntries array; DB rows are the admin-editable mirror.
