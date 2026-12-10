/*
# Remove unused contact table permissions

1. Purpose
- Remove unrelated PostgreSQL privileges that are not needed by the public contact form.

2. Modified Tables
- `contact_submissions`
- Revoke REFERENCES, TRIGGER, and TRUNCATE from `anon` and `authenticated`.

3. Security
- The only remaining browser write permission is column-level INSERT on `name`, `email`, and `brief`.
- Visitors still cannot read, update, or delete saved enquiries.

4. Important notes
- No rows are removed and no stored data is changed.
- Database defaults continue to populate the submission id and creation time.
*/

REVOKE REFERENCES, TRIGGER, TRUNCATE ON public.contact_submissions FROM anon, authenticated;