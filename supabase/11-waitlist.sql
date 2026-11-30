-- 11: Launch waitlist. Visitors leave an email or mobile number to hear when orders open.
-- Run after 02–10, in the Supabase SQL Editor. Safe to run again.

create table if not exists public.waitlist (
  id bigserial primary key,
  name text check (name is null or char_length(name) <= 80),
  contact text not null unique check (char_length(contact) between 5 and 120),
  product_slug text,
  created_at timestamptz not null default now()
);
create index if not exists waitlist_created_at_idx on public.waitlist (created_at desc);

alter table public.waitlist enable row level security;
-- Signed-in users may try to read/delete; the policies below then allow admins only.
grant select, delete on public.waitlist to authenticated;

-- Only admins can read or remove entries. Visitors add themselves through join_waitlist() below.
drop policy if exists "admins read waitlist" on public.waitlist;
create policy "admins read waitlist" on public.waitlist for select to authenticated using (public.is_admin());
drop policy if exists "admins delete waitlist" on public.waitlist;
create policy "admins delete waitlist" on public.waitlist for delete to authenticated using (public.is_admin());

-- Adds a visitor once. Accepts an email or an Indian mobile number (stored as +91XXXXXXXXXX).
-- Returns 'added' or 'already'. Limits to 60 sign-ups a minute across the site to blunt spam.
create or replace function public.join_waitlist(p_name text, p_contact text, p_product text default null)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_contact text := lower(trim(coalesce(p_contact, '')));
  v_digits text := regexp_replace(coalesce(p_contact, ''), '\D', '', 'g');
  v_name text := nullif(left(trim(coalesce(p_name, '')), 80), '');
  v_rows int;
begin
  if v_contact ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(v_contact) <= 120 then
    null; -- email
  elsif v_digits ~ '^(91|0)?[6-9][0-9]{9}$' then
    v_contact := '+91' || right(v_digits, 10);
  else
    raise exception 'Please enter a valid email or 10-digit mobile number.';
  end if;

  if (select count(*) from public.waitlist w where w.created_at > now() - interval '1 minute') >= 60 then
    raise exception 'Too many sign-ups right now. Please try again in a minute.';
  end if;

  insert into public.waitlist (name, contact, product_slug)
  values (v_name, v_contact, nullif(left(trim(coalesce(p_product, '')), 80), ''))
  on conflict (contact) do nothing;
  get diagnostics v_rows = row_count;
  return case when v_rows = 1 then 'added' else 'already' end;
end;
$$;

revoke all on function public.join_waitlist(text, text, text) from public;
grant execute on function public.join_waitlist(text, text, text) to anon, authenticated;

-- Make the new table and function visible to the website straight away.
notify pgrst, 'reload schema';
