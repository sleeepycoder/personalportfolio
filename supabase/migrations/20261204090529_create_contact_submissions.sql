/*
# Create contact submissions table

1. Purpose
- Store project enquiries submitted through the portfolio contact form so they can be reviewed later instead of existing only in an email draft.
- This is a single-tenant, no-sign-in contact capture flow. Visitors may submit a request, but submissions are not publicly readable.

2. New Tables
- `contact_submissions`
- `id` (uuid, primary key): Unique submission identifier.
- `name` (text): Visitor's name, required and limited to 120 characters.
- `email` (text): Visitor's reply email, required and validated with a basic email shape check.
- `brief` (text): Visitor's project description, required and limited to 5,000 characters.
- `created_at` (timestamptz): Time the request was stored, defaulting to the current time.

3. Security
- Row Level Security is enabled.
- Anonymous and authenticated visitors can insert a validated request only.
- Anonymous and authenticated visitors cannot read, update, or delete submissions.
- The Data API grant is limited to INSERT on visitor-editable columns.

4. Important notes
- No sign-in or personal account ownership is added because the portfolio is intentionally public.
- The email and brief are accepted from the public form and should be treated as untrusted user input by any future admin workflow.
*/

CREATE TABLE IF NOT EXISTS public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(btrim(name)) BETWEEN 1 AND 120),
  email text NOT NULL CHECK (
    char_length(btrim(email)) BETWEEN 3 AND 320
    AND email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
  ),
  brief text NOT NULL CHECK (char_length(btrim(brief)) BETWEEN 1 AND 5000),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, email, brief) ON public.contact_submissions TO anon, authenticated;

DROP POLICY IF EXISTS "Public can submit contact requests" ON public.contact_submissions;
CREATE POLICY "Public can submit contact requests"
ON public.contact_submissions FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(btrim(name)) BETWEEN 1 AND 120
  AND char_length(btrim(email)) BETWEEN 3 AND 320
  AND email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
  AND char_length(btrim(brief)) BETWEEN 1 AND 5000
);

DROP POLICY IF EXISTS "Contact requests are not public" ON public.contact_submissions;
CREATE POLICY "Contact requests are not public"
ON public.contact_submissions FOR SELECT
TO anon, authenticated
USING (false);

DROP POLICY IF EXISTS "Contact requests cannot be changed publicly" ON public.contact_submissions;
CREATE POLICY "Contact requests cannot be changed publicly"
ON public.contact_submissions FOR UPDATE
TO anon, authenticated
USING (false)
WITH CHECK (false);

DROP POLICY IF EXISTS "Contact requests cannot be deleted publicly" ON public.contact_submissions;
CREATE POLICY "Contact requests cannot be deleted publicly"
ON public.contact_submissions FOR DELETE
TO anon, authenticated
USING (false);