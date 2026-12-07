create table if not exists public.cms_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.cms_admins enable row level security;

create policy "Admins can read their own access"
  on public.cms_admins for select
  to authenticated
  using (user_id = (select auth.uid()));

create or replace function public.is_cms_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.cms_admins
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_cms_admin() from public;
grant execute on function public.is_cms_admin() to authenticated;

create table if not exists public.cms_documents (
  key text primary key,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.cms_documents enable row level security;

create policy "Anyone can read CMS content"
  on public.cms_documents for select
  to anon, authenticated
  using (true);

create policy "CMS admins can add content"
  on public.cms_documents for insert
  to authenticated
  with check ((select public.is_cms_admin()));

create policy "CMS admins can update content"
  on public.cms_documents for update
  to authenticated
  using ((select public.is_cms_admin()))
  with check ((select public.is_cms_admin()));

create policy "CMS admins can delete content"
  on public.cms_documents for delete
  to authenticated
  using ((select public.is_cms_admin()));

grant select on public.cms_documents to anon, authenticated;
grant insert, update, delete on public.cms_documents to authenticated;
grant select on public.cms_admins to authenticated;
