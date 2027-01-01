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
- Experience section styled like a QA test-runner panel: suite-header-style payroll-employer bar for Talentfox HR Solutions (with live status dot) at top of the "Selected work" list; each project entry shows a small passing-test-style checkmark beside its number
- Technical skills: six responsive card groups (Programming languages; UI and functional testing; API and test design; CI/CD and reporting; Cloud and delivery; Methods and architecture)
- Services: UI automation, API testing, CI/CD quality
- Experience ordering: Cisco Control Center first (current engagement; Selenium-to-Cypress migration, Jenkins build error resolution), Gresham second ("ended September"), then Wayfair, Direct Shifts
- Cisco entry displays without its project title; all other entries (Gresham, Wayfair, Direct Shifts) show their titles normally
- Responsive layout with working mobile menu; production-quality, non-cookie-cutter aesthetic per global instructions
- Social share thumbnail: custom 1200×630 SVG-rendered image in control-room style (QA branding, lime accents, headline "Quality engineering for release confidence", mini test-run dashboard, services list, "Noida, India · Remote availability"); wired into page metadata; simplified palette to bright white/lime and larger labels for preview-renderer legibility

## Decisions, constraints & rationale

- vite-react starter; JSX + Tailwind + Lucide React icons (per `.bolt/prompt`); `@/` path alias
- Talentfox HR Solutions treated as payroll employer — surfaced only as a suite-header-style bar in the experience section, not as a project entry
- A prior edit accidentally removed all project titles; user corrected this: restore all entries, hide only Cisco's project title. Restoration applied; caution when editing the experience list — match exact import/spacing to avoid partial application
- Test-runner UI additions are CSS-only styling; Cisco remains first as the current engagement
- Enquiry form persists to Supabase (name, email, project brief); mailto fallback (pre-filled with visitor name and project brief) if save fails
- Supabase: public submit-only access, column-level permissions; no public read/edit/delete
- Contact form shows saving state, success message, or fallback
- Resend chosen for owner email alerts, server-side only to protect visitor data; destination `pankajschauhan0592@gmail.com`; implementation paused awaiting Resend API key connection
- Control-room redesign and test-runner styling applied to visible layer only; content, structure, and contact flow kept intact
- Thumbnail produced via hand-crafted SVG rendered with ImageMagick (system-font constraints: no letter-spacing attribute, bright colors for contrast); duplicate card declarations removed from metadata
- Build, lint, and type checks pass; unused icon imports cleaned

## Open questions & assumptions

- Resume is source of truth for experience, services, skills, strengths; Talentfox HR Solutions role details come from user-supplied context (payroll company)
- Reason for hiding only Cisco's project title not stated — confirm if it should stay hidden long-term
- No admin/dashboard for viewing saved enquiries yet
- LinkedIn and email assumed preferred channels alongside DB-captured enquiries
- Awaiting Resend API key connection before completing notification flow