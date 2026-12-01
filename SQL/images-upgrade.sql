-- ============================================================================
-- EXTRA PRODUCT PHOTOS (supabase/images-upgrade.sql)
-- Run this ONCE in Supabase > SQL Editor. It is safe to run again.
-- What it does: creates the table product_images, one row per extra photo.
-- The main photo stays in products.image_url (it is shown first).
-- Add photos in Table Editor > product_images > Insert row:
--   product_id = pick the product, url = the web address of the photo,
--   sort_order = 1, 2, 3 ... (the lowest number is shown first after the main photo)
-- ============================================================================

create table if not exists public.product_images (
  id          uuid primary key default gen_random_uuid(),
  product_id  uuid not null references public.products(id) on delete cascade,  -- removed together with the product
  url         text not null,                       -- web address of the photo
  sort_order  integer not null default 0,          -- order of the photos
  created_at  timestamptz not null default now()
);

-- Quicker lookup of the photos of one product
create index if not exists product_images_product_idx on public.product_images (product_id, sort_order);

-- Visitors may read the photos of active products, but not change anything
alter table public.product_images enable row level security;
drop policy if exists "read product images" on public.product_images;
create policy "read product images" on public.product_images
  for select to anon, authenticated
  using (exists (select 1 from public.products p where p.id = product_id and p.active));
