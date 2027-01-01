# Project memory

## Product intent & audience

- QA automation freelancer portfolio generated from resume details
- Audience: potential clients on Upwork and similar freelance platforms
- Goal: convert visitors into enquiries by showing outcomes, proof of experience, and an easy contact path

## Brand personality & voice

- Professional, outcome-focused, confidence-driven; sells results and proof rather than duties
- Voice leans into QA engineering identity: test runs, quality gates, release signals

## Visual design & UX direction

- "QA control room" aesthetic: technical, control-dashboard feel rather than generic engineering portfolio
- Color system: professional navy, lime accent, neutral base; status colors for pass/regression/release signals
- Header uses QA-focused language; brand mark labeled "QA"
- Hero features a live-looking test-run dashboard: regression status, quality gates, release signals
- Subtle grid background; card styling reinforces dashboard/control-room feel
- Sections: hero dashboard, services, technical skills, "What I bring" strengths, selected experience/case studies, working process, contact
- Experience section styled like a QA test-runner panel: entries show passing-test-style checkmarks beside numbers
- Experience section now shows **Cisco only** as the client, with **no project-name headings** — engagement details (current status, Selenium-to-Cypress migration, Jenkins build error resolution, tools, outcomes) retained; other clients (Gresham, Wayfair, Direct Shifts) and the payroll-employer banner removed
- Technical skills: six responsive card groups (Programming languages; UI and functional testing; API and test design; CI/CD and reporting; Cloud and delivery; Methods and architecture) sourced from resume skill keywords
- Services: UI automation, API testing, CI/CD quality
- Responsive layout with working mobile menu; production-quality, non-cookie-cutter aesthetic per global instructions
- Social share thumbnail: custom 1200×630 SVG-rendered image in control-room style (QA branding, lime accents, headline "Quality engineering for release confidence", mini test-run dashboard, services list, "Noida, India · Remote availability"); wired into page metadata; simplified palette to bright white/lime and larger labels for preview-renderer legibility

## Decisions, constraints & rationale

- vite-react starter; JSX + Tailwind + Lucide React icons (per `.bolt/prompt`); `@/` path alias
- Talentfox HR Solutions treated as payroll employer — no longer displayed at all after the single-client change
- User directive: display only the Cisco client, omit project names — preferred over showing the full client list
- Test-runner UI additions are CSS-only styling
- Enquiry form persists to Supabase (name, email, project brief); mailto fallback (pre-filled with visitor name and project brief) if save fails
- Supabase: public submit-only access, column-level permissions; no public read/edit/delete
- Contact form shows saving state, success message, or fallback
- Resend chosen for owner email alerts, server-side only to protect visitor data; destination `pankajschauhan0592@gmail.com`; implementation paused awaiting Resend API key connection
- Control-room redesign and test-runner styling applied to visible layer only; content, structure, and contact flow kept intact
- Thumbnail produced via hand-crafted SVG rendered with ImageMagick (system-font constraints: no letter-spacing attribute, bright colors for contrast)
- Build, lint, and type checks pass; unused icon imports cleaned

## Open questions & assumptions

- Resume is source of truth for experience, services, skills, strengths
- Whether removed clients (Gresham, Wayfair, Direct Shifts) should return elsewhere (e.g. stats or skills context) is unresolved
- No admin/dashboard for viewing saved enquiries yet
- LinkedIn and email assumed preferred channels alongside DB-captured enquiries
- Awaiting Resend API key connection before completing notification flow