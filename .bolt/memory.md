# Project memory

## Product intent & audience

- QA automation freelancer portfolio generated from resume details
- Audience: potential clients on Upwork and similar freelance platforms
- Goal: convert visitors into enquiries by showing outcomes, proof of experience, and an easy contact path

## Brand personality & voice

- Professional, outcome-focused, confidence-driven; sells results and proof rather than duties
- Voice now leans into QA engineering identity: test runs, quality gates, release signals

## Visual design & UX direction

- "QA control room" aesthetic redesign (latest direction): technical, control-dashboard feel rather than generic engineering portfolio
- Color system: professional navy, lime accent, neutral base; status colors used for pass/regression/release signals
- Header uses QA-focused language; brand mark labeled "QA"
- Hero features a live-looking test-run dashboard: regression status, quality gates, release signals
- Subtle grid background; card styling reinforces dashboard/control-room feel
- Sections: hero dashboard, services, technical skills, "What I bring" strengths, selected experience/case studies, working process, contact
- Technical skills: six responsive card groups (Programming languages; UI and functional testing; API and test design; CI/CD and reporting; Cloud and delivery; Methods and architecture) sourced from resume skill keywords
- Services: UI automation, API testing, CI/CD quality
- Experience ordering: Cisco Control Center first (current engagement; Selenium-to-Cypress migration, Jenkins build error resolution), Gresham second ("ended September"), then Wayfair, Direct Shifts
- Responsive layout with working mobile menu; production-quality, non-cookie-cutter aesthetic per global instructions

## Decisions, constraints & rationale

- vite-react starter; JSX + Tailwind + Lucide React icons (per `.bolt/prompt`); `@/` path alias
- Enquiry form persists to Supabase (name, email, project brief); mailto fallback (pre-filled with visitor name and project brief) if save fails
- Supabase: public submit-only access, column-level permissions; no public read/edit/delete
- Contact form shows saving state, success message, or fallback
- Resend chosen for owner email alerts, server-side only to protect visitor data; destination `pankajschauhan0592@gmail.com`; implementation paused awaiting Resend API key connection
- QA control-room redesign applied to visible layer only; content, structure, and contact flow kept intact
- Build, type, and lint checks pass; unused icon imports cleaned

## Open questions & assumptions

- Resume is source of truth for experience, services, skills, strengths
- No admin/dashboard for viewing saved enquiries yet
- LinkedIn and email assumed preferred channels alongside DB-captured enquiries
- Awaiting Resend API key connection before completing notification flow