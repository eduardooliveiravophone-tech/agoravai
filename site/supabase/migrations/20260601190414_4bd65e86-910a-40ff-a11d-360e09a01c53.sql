DROP POLICY IF EXISTS "Admins can upload property images" ON storage.objects;
DROP POLICY IF EXISTS "Admins can update property images" ON storage.objects;
DROP POLICY IF EXISTS "Admins can delete property images" ON storage.objects;

CREATE POLICY "Authenticated can upload property images" ON storage.objects
FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'property-images');

CREATE POLICY "Authenticated can update property images" ON storage.objects
FOR UPDATE TO authenticated
USING (bucket_id = 'property-images');

CREATE POLICY "Authenticated can delete property images" ON storage.objects
FOR DELETE TO authenticated
USING (bucket_id = 'property-images');