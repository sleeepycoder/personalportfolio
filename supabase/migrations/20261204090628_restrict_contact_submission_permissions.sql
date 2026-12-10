/*
# Restrict contact submission permissions

1. Purpose
- Tighten the Data API privileges on `contact_submissions` after verifying the public contact flow.
- Visitors need to create a request, but they must never be able to browse, edit, or delete saved enquiries.

2. Modified Tables
- `contact_submissions`
- Remove table-level SELECT, UPDATE, and DELETE privileges from `anon` and `authenticated`.
- Remove broad table-level INSERT privilege and grant INSERT only on `name`, `email`, and `brief`.

3. Security
- Row Level Security policies remain in place.
- Public access is limited to inserting validated visitor-provided contact fields.
- No read or mutation access is exposed to the browser.

4. Important notes
- The portfolio has no sign-in flow, so the public form continues to use the `anon` role.
- This change does not remove any rows or change any stored data.
*/

REVOKE SELECT, INSERT, UPDATE, DELETE ON public.contact_submissions FROM anon, authenticated;
GRANT INSERT (name, email, brief) ON public.contact_submissions TO anon, authenticated;