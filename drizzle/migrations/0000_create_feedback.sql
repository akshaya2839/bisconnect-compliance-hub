CREATE TABLE public.feedback (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text CHECK (name IS NULL OR char_length(name) <= 100),
  email text CHECK (email IS NULL OR char_length(email) <= 255),
  topic text NOT NULL DEFAULT 'General' CHECK (char_length(topic) <= 60),
  rating smallint NOT NULL CHECK (rating BETWEEN 1 AND 5),
  message text NOT NULL CHECK (char_length(message) BETWEEN 5 AND 2000),
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT INSERT ON public.feedback TO anon, authenticated;
GRANT ALL ON public.feedback TO service_role;

ALTER TABLE public.feedback ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can send feedback"
ON public.feedback FOR INSERT TO anon, authenticated
WITH CHECK (rating BETWEEN 1 AND 5 AND char_length(message) BETWEEN 5 AND 2000);