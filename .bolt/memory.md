# Project memory

## Product intent & audience

- QA automation freelancer portfolio generated from resume details
- Audience: potential clients on Upwork and similar freelance platforms
- Goal: convert visitors into enquiries by showing outcomes, proof of experience, and an easy contact path

## Brand personality & voice

- Professional, outcome-focused, confidence-driven
- Emphasizes "release confidence" and quality assurance value
- Sells results and proof rather than listing duties

## Visual design & UX direction

- Color system: professional navy, lime accent, neutral base
- Sections: hero, services, technical skills, "What I bring" strengths, selected experience/case studies, working process, contact
- Technical skills section: six responsive card groups — Programming languages; UI and functional testing; API and test design; CI/CD and reporting; Cloud and delivery; Methods and architecture
- Skills highlighted: JavaScript, TypeScript, Cypress, Selenium, WebdriverIO, Postman, Jenkins, CircleCI, AWS, Docker, Jira, Page Object Model, Agile, TDD, BDD, reporting
- Services highlighted: UI automation, API testing, CI/CD quality
- "What I bring" includes: test strategy, framework modernization, team enablement (plus resume-backed detail: risk-based planning, Selenium-to-Cypress migration, Page Object Model, defect triage, code reviews, mentoring)
- Selected experience ordering: Cisco Control Center first (current engagement), Gresham second (ended September), then Wayfair, Direct Shifts
- Cisco Control Center featured: Selenium-to-Cypress migration and Jenkins build error resolution during migration
- Responsive layout with working mobile menu/navigation
- Contact form shows saving state, success message, or direct email fallback (pre-filled mailto with visitor name and project brief)
- Production-quality, non-cookie-cutter aesthetic per global instructions

## Decisions, constraints & rationale

- Built on vite-react starter; JSX + Tailwind CSS + Lucide React icons (per `.bolt/prompt`)
- Uses `@/` path alias for imports (per `.bolt/prompt`)
- Enquiry form persists submissions to Supabase (name, email, project brief); keeps email fallback if save fails
- Supabase security: public submit-only access; no public read, edit, or delete of saved enquiries; column-level submit permissions on the three form fields
- Dual contact path rationale: DB persistence plus mailto fallback to avoid losing leads on failure
- Cisco Control Center positioned first (current engagement); Gresham retained with "ended September" label
- Skills section added with navigation entry; section data sourced from resume skill keywords grouped into six categories
- Build, type, and lint checks pass; unused icon imports cleaned; mobile navigation verified functional
- Email notification: Resend chosen as provider; secure server-side alert flow, must not expose visitor data publicly
- Owner notification destination confirmed: `pankajschauhan0592@gmail.com`
- Blocker: no Resend API key connected yet; implementation paused until connection is enabled

## Open questions & assumptions

- Resume details were used as source of truth for experience, services, skills, and "What I bring" strengths
- No admin/dashboard for viewing saved enquiries yet — owner-side retrieval flow not requested
- LinkedIn and email assumed to be preferred contact channels alongside DB-captured enquiries
- Freelance platform-specific tailoring not yet requested
- Awaiting Resend API key connection before completing the enquiry notification flow