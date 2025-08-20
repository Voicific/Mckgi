-- Storage bucket creation and policies
-- Created: 2025-08-18

-- Create storage buckets
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES 
  ('venture-logos', 'venture-logos', true, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml']),
  ('news-images', 'news-images', true, 10485760, ARRAY['image/jpeg', 'image/png', 'image/webp']),
  ('site-assets', 'site-assets', true, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'])
ON CONFLICT (id) DO NOTHING;

-- Storage policies for public read access
CREATE POLICY "Public read access for venture logos" ON storage.objects
  FOR SELECT USING (bucket_id = 'venture-logos');

CREATE POLICY "Public read access for news images" ON storage.objects
  FOR SELECT USING (bucket_id = 'news-images');

CREATE POLICY "Public read access for site assets" ON storage.objects
  FOR SELECT USING (bucket_id = 'site-assets');

-- Admin upload policies (in production, check auth.uid() for admin role)
CREATE POLICY "Admin upload venture logos" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'venture-logos');

CREATE POLICY "Admin upload news images" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'news-images');

CREATE POLICY "Admin upload site assets" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'site-assets');

-- Admin update policies
CREATE POLICY "Admin update venture logos" ON storage.objects
  FOR UPDATE USING (bucket_id = 'venture-logos');

CREATE POLICY "Admin update news images" ON storage.objects
  FOR UPDATE USING (bucket_id = 'news-images');

CREATE POLICY "Admin update site assets" ON storage.objects
  FOR UPDATE USING (bucket_id = 'site-assets');

-- Admin delete policies
CREATE POLICY "Admin delete venture logos" ON storage.objects
  FOR DELETE USING (bucket_id = 'venture-logos');

CREATE POLICY "Admin delete news images" ON storage.objects
  FOR DELETE USING (bucket_id = 'news-images');

CREATE POLICY "Admin delete site assets" ON storage.objects
  FOR DELETE USING (bucket_id = 'site-assets');