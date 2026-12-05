-- ==============================================================================
-- BioBuddy: Supabase Storage Bucket & Least-Privilege RLS Policies for Avatars
-- Project URL: https://ydcksomyjcgpkytgafzn.supabase.co
--
-- Purpose:
--   1. Idempotently ensures the 'avatars' bucket exists with 5MB limit and
--      image-only MIME restrictions (image/jpeg, image/png, image/webp).
--   2. Configures least-privilege RLS policies on storage.objects so:
--      - Any viewer can read avatar images from the public 'avatars' bucket.
--      - Authenticated users can ONLY upload, update, or delete objects inside
--        their own folder: avatars/<auth.uid()>/...
--      - Users CANNOT overwrite or delete another student's photos.
-- ==============================================================================

-- 1. Ensure the 'avatars' bucket exists with safe MIME & file-size limits
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'avatars',
  'avatars',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set
  public = true,
  file_size_limit = 5242880,
  allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp'];

-- 2. Ensure RLS is enabled on storage.objects
alter table storage.objects enable row level security;

-- 3. Idempotent least-privilege policies on storage.objects for bucket 'avatars'
do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'storage' and tablename = 'objects' and policyname = 'BioBuddy avatars are publicly readable'
  ) then
    create policy "BioBuddy avatars are publicly readable"
      on storage.objects for select
      to public
      using (bucket_id = 'avatars');
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'storage' and tablename = 'objects' and policyname = 'BioBuddy authenticated users can upload own avatar'
  ) then
    create policy "BioBuddy authenticated users can upload own avatar"
      on storage.objects for insert
      to authenticated
      with check (
        bucket_id = 'avatars'
        and (storage.foldername(name))[1] = auth.uid()::text
      );
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'storage' and tablename = 'objects' and policyname = 'BioBuddy authenticated users can update own avatar'
  ) then
    create policy "BioBuddy authenticated users can update own avatar"
      on storage.objects for update
      to authenticated
      using (
        bucket_id = 'avatars'
        and (storage.foldername(name))[1] = auth.uid()::text
      )
      with check (
        bucket_id = 'avatars'
        and (storage.foldername(name))[1] = auth.uid()::text
      );
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'storage' and tablename = 'objects' and policyname = 'BioBuddy authenticated users can delete own avatar'
  ) then
    create policy "BioBuddy authenticated users can delete own avatar"
      on storage.objects for delete
      to authenticated
      using (
        bucket_id = 'avatars'
        and (storage.foldername(name))[1] = auth.uid()::text
      );
  end if;
end $$;
