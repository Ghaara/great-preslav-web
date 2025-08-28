-- Remove admin requirements from gallery policies since we removed auth
DROP POLICY IF EXISTS "gallery_images_insert_admin" ON public.gallery_images;
DROP POLICY IF EXISTS "gallery_images_update_admin" ON public.gallery_images;
DROP POLICY IF EXISTS "gallery_images_delete_admin" ON public.gallery_images;
DROP POLICY IF EXISTS "gallery_images_storage_insert" ON storage.objects;
DROP POLICY IF EXISTS "gallery_images_storage_delete" ON storage.objects;

-- Create new policies that allow anyone to insert/update/delete
CREATE POLICY "gallery_images_insert_all" 
  ON public.gallery_images FOR INSERT 
  WITH CHECK (true);

CREATE POLICY "gallery_images_update_all" 
  ON public.gallery_images FOR UPDATE 
  USING (true);

CREATE POLICY "gallery_images_delete_all" 
  ON public.gallery_images FOR DELETE 
  USING (true);

-- Allow anyone to upload to storage
CREATE POLICY "gallery_images_storage_insert_all" 
  ON storage.objects FOR INSERT 
  WITH CHECK (bucket_id = 'gallery-images');

CREATE POLICY "gallery_images_storage_delete_all" 
  ON storage.objects FOR DELETE 
  USING (bucket_id = 'gallery-images');
