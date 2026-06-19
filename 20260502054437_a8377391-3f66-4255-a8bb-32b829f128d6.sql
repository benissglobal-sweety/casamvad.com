CREATE TABLE public.contact_submissions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT,
  email TEXT NOT NULL,
  service TEXT NOT NULL,
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

-- Anyone (including anonymous) can submit an enquiry
CREATE POLICY "Anyone can submit a contact enquiry"
ON public.contact_submissions
FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(name) BETWEEN 2 AND 100
  AND length(email) BETWEEN 3 AND 255
  AND length(service) BETWEEN 1 AND 100
  AND (phone IS NULL OR length(phone) <= 20)
  AND (message IS NULL OR length(message) <= 2000)
);

-- Only authenticated team members can read enquiries
CREATE POLICY "Authenticated users can view enquiries"
ON public.contact_submissions
FOR SELECT
TO authenticated
USING (true);
