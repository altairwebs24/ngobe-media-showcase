CREATE POLICY "Public can view Ngobe media"
ON storage.objects
FOR SELECT
TO anon, authenticated
USING (bucket_id = 'ngobe-media');