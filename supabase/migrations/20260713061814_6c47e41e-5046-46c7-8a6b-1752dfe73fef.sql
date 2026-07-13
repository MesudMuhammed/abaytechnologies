
-- contact_submissions
DROP POLICY IF EXISTS "Anyone can submit contact" ON public.contact_submissions;
CREATE POLICY "Anyone can submit contact"
ON public.contact_submissions
FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(trim(name)) BETWEEN 1 AND 200
  AND length(email) BETWEEN 3 AND 320
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND length(trim(message)) BETWEEN 1 AND 5000
  AND (phone IS NULL OR length(phone) <= 50)
);

-- job_applications
DROP POLICY IF EXISTS "Anyone can apply" ON public.job_applications;
CREATE POLICY "Anyone can apply"
ON public.job_applications
FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(trim(position_id)) BETWEEN 1 AND 100
  AND length(trim(position_title)) BETWEEN 1 AND 200
  AND length(trim(name)) BETWEEN 1 AND 200
  AND length(email) BETWEEN 3 AND 320
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND length(phone) BETWEEN 1 AND 50
  AND length(trim(cover_note)) BETWEEN 1 AND 5000
  AND (portfolio_url IS NULL OR length(portfolio_url) <= 500)
);

-- project_requests
DROP POLICY IF EXISTS "Anyone can request project" ON public.project_requests;
CREATE POLICY "Anyone can request project"
ON public.project_requests
FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(trim(name)) BETWEEN 1 AND 200
  AND length(email) BETWEEN 3 AND 320
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND length(trim(service)) BETWEEN 1 AND 200
  AND length(trim(details)) BETWEEN 1 AND 5000
  AND (phone IS NULL OR length(phone) <= 50)
  AND (company IS NULL OR length(company) <= 200)
  AND (budget IS NULL OR length(budget) <= 100)
);
