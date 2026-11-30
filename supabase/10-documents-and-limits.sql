-- 1. Quality documents (lab report, licences, specification) uploaded from /admin → Settings → Documents.
-- 2. Spam limits on orders.
-- Run once in Supabase → SQL Editor, after 09. Safe to run again.

alter table public.settings add column if not exists doc_lab_report text check (doc_lab_report is null or doc_lab_report like 'https://%');
alter table public.settings add column if not exists doc_licences text check (doc_licences is null or doc_licences like 'https://%');
alter table public.settings add column if not exists doc_specification text check (doc_specification is null or doc_specification like 'https://%');

-- Public bucket for the documents (anyone can view, only admins can change). PDF or image, up to 10 MB.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('documents', 'documents', true, 10485760, array['application/pdf', 'image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "admins upload documents" on storage.objects;
create policy "admins upload documents" on storage.objects for insert to authenticated
  with check (bucket_id = 'documents' and public.is_admin());
drop policy if exists "admins update documents" on storage.objects;
create policy "admins update documents" on storage.objects for update to authenticated
  using (bucket_id = 'documents' and public.is_admin());
drop policy if exists "admins delete documents" on storage.objects;
create policy "admins delete documents" on storage.objects for delete to authenticated
  using (bucket_id = 'documents' and public.is_admin());
drop policy if exists "admins list documents" on storage.objects;
create policy "admins list documents" on storage.objects for select to authenticated
  using (bucket_id = 'documents' and public.is_admin());

-- Spam limits, checked before every order (runs inside place_order's transaction):
--   at most 3 orders from one phone number in 30 minutes, and 30 orders from everyone in 10 minutes.
create or replace function public.check_order_limits(order_phone text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.orders o where o.phone = order_phone and o.created_at > now() - interval '30 minutes') >= 3 then
    raise exception 'You have placed several orders just now. Please wait a few minutes, or contact us on WhatsApp or email.';
  end if;
  if (select count(*) from public.orders o where o.created_at > now() - interval '10 minutes') >= 30 then
    raise exception 'We are receiving a lot of orders right now. Please try again in a few minutes.';
  end if;
end $$;
revoke all on function public.check_order_limits(text) from public;

create index if not exists orders_phone_created_idx on public.orders (phone, created_at desc);
create index if not exists orders_created_idx on public.orders (created_at desc);

-- place_order, now calling check_order_limits.
create or replace function public.place_order(customer jsonb, items jsonb)
returns json language plpgsql security definer set search_path = public as $$
declare
  v_order_id bigint;
  v_number text;
  v_subtotal integer := 0;
  v_shipping integer;
  v_payment text;
  v_item jsonb;
  v_product public.products;
  v_qty integer;
begin
  if not coalesce((select s.sales_open from public.settings s where s.id = 1), false) then
    raise exception 'We are launching soon. Orders are not open yet.';
  end if;
  if jsonb_typeof(items) <> 'array' or jsonb_array_length(items) = 0 or jsonb_array_length(items) > 20 then
    raise exception 'Cart is empty or too large';
  end if;
  -- The same product twice would get past the stock check, so each product may appear once.
  if (select count(distinct x->>'slug') from jsonb_array_elements(items) x) <> jsonb_array_length(items) then
    raise exception 'Cart has the same product twice';
  end if;
  if coalesce(customer->>'first_name', '') = '' or coalesce(customer->>'phone', '') !~ '^[6-9][0-9]{9}$'
     or coalesce(customer->>'pincode', '') !~ '^[1-9][0-9]{5}$' or coalesce(customer->>'address1', '') = ''
     or coalesce(customer->>'city', '') = '' then
    raise exception 'Missing or invalid delivery details';
  end if;
  perform public.check_order_limits(customer->>'phone');

  for v_item in select * from jsonb_array_elements(items) loop
    v_qty := (v_item->>'quantity')::integer;
    select * into v_product from public.products where slug = v_item->>'slug' and active;
    if not found then raise exception 'Product % is not available', v_item->>'slug'; end if;
    if v_qty is null or v_qty < 1 or v_qty > 50 then raise exception 'Invalid quantity'; end if;
    if v_product.track_stock and v_product.stock < v_qty then
      raise exception 'Only % left of %', greatest(v_product.stock, 0), v_product.name;
    end if;
    v_subtotal := v_subtotal + v_product.price * v_qty;
  end loop;

  v_shipping := coalesce(public.shipping_for(v_subtotal), 0);
  v_payment := case
    when customer->>'payment' = 'cod' and (select cod_enabled from public.settings where id = 1) then 'cod'
    else 'prepaid'
  end;

  v_number := 'MW-' || to_char(now() at time zone 'Asia/Kolkata', 'YYMMDD') || '-' || lpad((floor(random() * 10000))::text, 4, '0');
  while exists (select 1 from public.orders where number = v_number) loop
    v_number := 'MW-' || to_char(now() at time zone 'Asia/Kolkata', 'YYMMDD') || '-' || lpad((floor(random() * 10000))::text, 4, '0');
  end loop;

  insert into public.orders (number, first_name, last_name, phone, email, address1, address2, city, state, pincode, gstin, notes,
                             subtotal, shipping, total, payment_method)
  values (
    v_number,
    left(customer->>'first_name', 80), left(coalesce(customer->>'last_name', ''), 80), customer->>'phone',
    nullif(left(customer->>'email', 120), ''), left(customer->>'address1', 200), nullif(left(customer->>'address2', 200), ''),
    left(customer->>'city', 80), left(coalesce(customer->>'state', ''), 80), customer->>'pincode',
    nullif(upper(left(customer->>'gstin', 15)), ''), nullif(left(customer->>'notes', 500), ''),
    v_subtotal, v_shipping, v_subtotal + v_shipping, v_payment
  ) returning id into v_order_id;

  insert into public.order_items (order_id, product_slug, name, price, quantity)
    select v_order_id, p.slug, p.name, p.price, (i->>'quantity')::integer
    from jsonb_array_elements(items) i join public.products p on p.slug = i->>'slug';

  return json_build_object('number', v_number, 'subtotal', v_subtotal, 'shipping', v_shipping, 'total', v_subtotal + v_shipping, 'payment', v_payment);
end $$;

revoke all on function public.place_order(jsonb, jsonb) from public;
grant execute on function public.place_order(jsonb, jsonb) to anon, authenticated;

notify pgrst, 'reload schema';
