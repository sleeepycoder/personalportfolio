import { type FormEvent, useEffect, useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleDot,
  ClipboardCheck,
  Cloud,
  Code2,
  ExternalLink,
  GitBranch,
  Linkedin,
  Mail,
  Menu,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
  Terminal,
  TestTube2,
  UsersRound,
  X,
} from 'lucide-react';

const navItems = [
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Skills', href: '#skills' },
  { label: 'Selected work', href: '#work' },
  { label: 'Approach', href: '#approach' },
];

const capabilities = [
  {
    number: '01',
    icon: TestTube2,
    title: 'UI automation',
    description:
      'Reliable, maintainable browser coverage that protects the workflows your customers use every day.',
    tags: ['Cypress', 'WebdriverIO', 'Selenium', 'Playwright'],
  },
  {
    number: '02',
    icon: Terminal,
    title: 'API quality',
    description:
      'Deep validation for REST services, integrations, and business-critical flows before they reach production.',
    tags: ['Postman', 'REST APIs', 'Mocha', 'Chai'],
  },
  {
    number: '03',
    icon: ShieldCheck,
    title: 'Release confidence',
    description:
      'CI/CD quality gates, focused regression suites, and reporting that make every release easier to trust.',
    tags: ['CircleCI', 'JUnit', 'Allure', 'GitHub'],
  },
  {
    number: '04',
    icon: ClipboardCheck,
    title: 'Test strategy',
    description:
      'Risk-based scenarios and regression planning that keep coverage focused on the workflows that matter most.',
    tags: ['SDLC', 'STLC', 'Agile/Scrum', 'TDD & BDD'],
  },
  {
    number: '05',
    icon: GitBranch,
    title: 'Framework modernization',
    description:
      'Practical framework design and migration work that makes automation easier to maintain, extend, and trust.',
    tags: ['Selenium', 'Cypress', 'TypeScript', 'Page Object Model'],
  },
  {
    number: '06',
    icon: UsersRound,
    title: 'Team enablement',
    description:
      'Clear standards, defect triage, code reviews, and mentoring that help the entire QA team move with confidence.',
    tags: ['Jira', 'GitHub', 'Code reviews', 'Mentoring'],
  },
];

const skillGroups = [
  {
    number: '01',
    icon: Code2,
    title: 'Programming languages',
    description: 'The languages and runtime tools I use to build maintainable automation from the ground up.',
    skills: ['JavaScript', 'TypeScript', 'Node.js', 'MySQL'],
  },
  {
    number: '02',
    icon: TestTube2,
    title: 'UI & functional testing',
    description: 'Browser automation across modern web applications, from fast smoke coverage to full regression.',
    skills: ['Cypress', 'WebdriverIO', 'Selenium', 'Playwright', 'Mocha', 'TestNG'],
  },
  {
    number: '03',
    icon: Terminal,
    title: 'API & test design',
    description: 'Service-level validation and test design that protects business rules beyond the interface.',
    skills: ['Postman', 'REST API automation', 'Chai', 'Cucumber BDD', 'Jira', 'Report Portal'],
  },
  {
    number: '04',
    icon: GitBranch,
    title: 'CI/CD & reporting',
    description: 'Quality gates and readable reporting that turn automation into a dependable release signal.',
    skills: ['CircleCI', 'Jenkins', 'Docker', 'JUnit', 'Mochawesome', 'Allure'],
  },
  {
    number: '05',
    icon: Cloud,
    title: 'Cloud & delivery',
    description: 'The delivery tools I use to keep automation connected to the teams and environments shipping it.',
    skills: ['AWS', 'Git', 'GitHub', 'VS Code', 'Pull requests'],
  },
  {
    number: '06',
    icon: ClipboardCheck,
    title: 'Methods & architecture',
    description: 'Structured ways of working that keep test suites clear, reusable, and aligned to product risk.',
    skills: ['SDLC', 'STLC', 'Agile/Scrum', 'TDD', 'BDD', 'Page Object Model'],
  },
];

const projects = [
  {
    id: '01',
    category: 'Current engagement · Test modernization',
    title: 'Cisco Control Center',
    client: 'Cisco · Currently working',
    summary:
      'Modernizing an existing Selenium automation suite by migrating critical coverage to Cypress and helping resolve Jenkins build errors during the transition.',
    outcome: 'Selenium → Cypress migration + Jenkins CI recovery',
    tools: ['Selenium', 'Cypress', 'Jenkins', 'JavaScript'],
    accent: 'blue',
  },
  {
    id: '02',
    category: 'Financial services · Ended Sep',
    title: 'Control Studio',
    client: 'Gresham · Freshworks',
    summary:
      'An enterprise financial web application where compliant, audit-ready releases are non-negotiable.',
    outcome: 'Framework ownership + release quality gates',
    tools: ['Cypress', 'TypeScript', 'CircleCI', 'Postman'],
    accent: 'gold',
  },
  {
    id: '03',
    category: 'E-commerce',
    title: 'Wayfair marketplace',
    client: 'Wayfair',
    summary:
      'High-volume ordering, supplier onboarding, catalog, and pricing workflows across five branded storefronts.',
    outcome: 'UI + API coverage across complex commerce flows',
    tools: ['Cypress', 'JavaScript', 'Postman', 'AWS'],
    accent: 'blue',
  },
  {
    id: '04',
    category: 'Healthcare staffing',
    title: 'Direct Shifts',
    client: 'Direct Shifts',
    summary:
      'A staffing platform connecting healthcare professionals with contract, permanent, per-diem, and travel roles.',
    outcome: 'Regression stability with Page Object Model',
    tools: ['WebdriverIO', 'JavaScript', 'Jira', 'Git'],
    accent: 'green',
  },
];

const processSteps = [
  {
    number: '01',
    title: 'Understand the risk',
    text: 'We map the product, the users, and the workflows where a defect would cost the most.',
  },
  {
    number: '02',
    title: 'Build the right coverage',
    text: 'I turn that understanding into focused UI and API scenarios, not a brittle pile of tests.',
  },
  {
    number: '03',
    title: 'Make quality visible',
    text: 'Clear reporting and practical release gates help your team ship with evidence, not guesswork.',
  },
];

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const revealTargets = document.querySelectorAll('.section-heading, .capability-card, .skill-group, .project-card, .process-step, .approach-intro, .contact-card, .proof-strip');
    revealTargets.forEach((el) => el.classList.add('reveal'));
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealTargets.forEach((el) => revealObserver.observe(el));

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActiveSection(`#${entry.target.id}`); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navItems.forEach((item) => {
      const section = document.querySelector(item.href);
      if (section) sectionObserver.observe(section);
    });

    return () => { revealObserver.disconnect(); sectionObserver.disconnect(); };
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setSubmitStatus('submitting');
    try {
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
      });
      if (!response.ok) throw new Error(`Form submission failed with status ${response.status}`);
    } catch (error) {
      console.error('contact submission failed', error);
      setSubmitStatus('error');
      return;
    }

    form.reset();
    setSubmitStatus('success');
  };

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="topline">
        <span>QA automation / test strategy / release confidence</span>
        <span className="topline-location"><CircleDot size={12} /> Noida, India · Remote ready</span>
      </div>

      <header className="site-header" id="top">
        <a className="brand" href="#top" aria-label="Pankaj Singh Chauhan home">
          <span className="brand-mark brand-mark-qa">QA</span>
          <span>Pankaj Singh Chauhan</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className={activeSection === item.href ? 'is-active' : undefined} aria-current={activeSection === item.href ? 'true' : undefined} onClick={() => setMenuOpen(false)}>{item.label}</a>
          ))}
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Start a conversation <ArrowUpRight /></a>
        </nav>
      </header>

      <main id="main-content">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> Quality engineering for release confidence</div>
            <h1>I make releases<br /><em>feel predictable.</em></h1>
            <p className="hero-lede">I help product teams find risk earlier, automate what matters, and ship with confidence.</p>
            <p className="hero-support">Senior QA Automation Engineer with 5+ years across financial services, e-commerce, and healthcare platforms. From the first test scenario to the last release report, I build quality systems teams can rely on.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#contact">Tell me about your project <ArrowRight size={17} /></a>
              <a className="text-link" href="#work">See selected work <ArrowDownRight size={17} /></a>
            </div>
          </div>

          <div className="hero-visual" aria-label="QA automation dashboard illustration">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="dashboard-card">
              <div className="dashboard-top"><span className="status-dot" /> test run / release gate <span className="dashboard-dim">RUNNING</span></div>
              <div className="dashboard-title">Regression status</div>
              <div className="dashboard-score"><strong>PASS</strong><span>3 / 3<br /><small>quality gates</small></span></div>
              <div className="signal-bars"><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
              <div className="dashboard-rule" />
              <div className="check-row"><CheckCircle2 size={15} /><span>Smoke suite</span><b>passed</b></div>
              <div className="check-row"><CheckCircle2 size={15} /><span>API contract tests</span><b>passed</b></div>
              <div className="check-row"><CheckCircle2 size={15} /><span>Regression suite</span><b>passed</b></div>
              <div className="dashboard-foot"><span><span className="live-dot" /> CI pipeline active</span><span>03:42</span></div>
            </div>
            <div className="floating-note note-top"><span className="note-icon"><Code2 size={15} /></span><span><b>Built to scale</b><small>Reusable test architecture</small></span></div>
            <div className="floating-note note-bottom"><span className="note-icon note-icon-lime"><Check size={15} /></span><span><b>Less release anxiety</b><small>More evidence, fewer surprises</small></span></div>
          </div>
        </section>

        <section className="proof-strip section-wrap" aria-label="Experience highlights">
          <div className="proof-item"><strong>5+</strong><span>years in QA<br />automation</span></div>
          <div className="proof-divider" />
          <div className="proof-item"><strong>3</strong><span>industries<br />understood</span></div>
          <div className="proof-divider" />
          <div className="proof-item"><strong>UI + API</strong><span>coverage from<br />one partner</span></div>
          <div className="proof-divider" />
          <div className="proof-quote">“The best automation is the kind that helps the whole team make better decisions.”</div>
        </section>

        <section className="capabilities section-wrap" id="capabilities">
          <div className="section-heading">
            <div><div className="eyebrow"><span className="eyebrow-line" /> What I bring</div><h2>Quality work that<br /><em>moves the product forward.</em></h2></div>
            <p>Not just scripts that turn green. A thoughtful quality layer designed around your product, your risk, and the way your team ships.</p>
          </div>
          <div className="capability-grid">
            {capabilities.map((capability) => {
              const Icon = capability.icon;
              return <article className="capability-card" key={capability.number}>
                <div className="card-number">{capability.number}</div>
                <div className="capability-icon"><Icon size={23} strokeWidth={1.7} /></div>
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
                <div className="tag-list">{capability.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <a className="card-arrow" href="#contact" aria-label={`Ask about ${capability.title}`}><ArrowUpRight size={19} /></a>
              </article>;
            })}
          </div>
        </section>

        <section className="skills-section" id="skills">
          <div className="section-wrap">
            <div className="section-heading skills-heading">
              <div><div className="eyebrow"><span className="eyebrow-line" /> Technical toolkit</div><h2>A practical stack for<br /><em>shipping with confidence.</em></h2></div>
              <p>Tools are only useful when they work together. This is the stack I use to move from a clear test idea to evidence a delivery team can act on.</p>
            </div>
            <div className="skills-grid">
              {skillGroups.map((group) => {
                const Icon = group.icon;
                return <article className="skill-group" key={group.number}>
                  <div className="skill-group-top"><div className="skill-group-icon"><Icon size={20} strokeWidth={1.8} /></div><span className="skill-group-number">{group.number}</span></div>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                  <div className="skill-chip-list">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                </article>;
              })}
            </div>
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="section-wrap">
            <div className="section-heading work-heading">
              <div><div className="eyebrow light"><span className="eyebrow-line" /> Selected experience</div><h2>Real products.<br /><em>Real-world complexity.</em></h2></div>
              <p>Every project below sharpened the same belief: quality should be a product advantage, not a final-stage checkpoint.</p>
            </div>
            <div className="employer-bar">
              <div className="employer-icon"><Building2 size={18} /></div>
              <div className="employer-copy"><span>Payroll employer</span><strong>Talentfox HR Solutions</strong></div>
              <div className="employer-status"><span className="employer-dot" /> QA automation engagements</div>
              <span className="employer-id">EMPLOYER / 01</span>
            </div>
            <div className="project-list">
              {projects.map((project) => <article className={`project-card accent-${project.accent}`} key={project.id}>
                <div className="project-index">{project.id}</div>
                <div className="project-main">
                  <div className="project-category">{project.category}</div>
                  <h3>{project.title}</h3>
                  <div className="project-client">{project.client}</div>
                  <p>{project.summary}</p>
                  <div className="project-outcome"><span>Focus</span>{project.outcome}</div>
                  <div className="project-tools">{project.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
                </div>
                <div className="project-visual">
                  <div className="mini-window"><div className="mini-window-top"><span /><span /><span /></div><div className="mini-chart"><i /><i /><i /><i /><i /><i /></div><div className="mini-lines"><span /><span /><span /></div></div>
                  <div className="project-arrow"><ArrowUpRight size={20} /></div>
                </div>
              </article>)}
            </div>
          </div>
        </section>

        <section className="approach section-wrap" id="approach">
          <div className="approach-intro"><div className="eyebrow"><span className="eyebrow-line" /> How I work</div><h2>Calm, clear,<br /><em>and collaborative.</em></h2><p>Good QA is a conversation. I join your team where it is, make the risks visible, and leave behind systems that keep working after the first delivery.</p><a className="text-link dark-link" href="mailto:pankajschauhan0592@gmail.com">Email me directly <ArrowRight size={17} /></a></div>
          <div className="process-list">{processSteps.map((step) => <div className="process-step" key={step.number}><div className="process-number">{step.number}</div><div><h3>{step.title}</h3><p>{step.text}</p></div><ChevronRight className="process-chevron" size={19} /></div>)}</div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-card">
            <div className="contact-copy"><div className="eyebrow light"><span className="eyebrow-line" /> Have a release to protect?</div><h2>Let’s make your<br /><em>next release stronger.</em></h2><p>Share a little about what you’re building, where quality feels hardest, or what you want to automate next.</p><div className="contact-links"><a href="mailto:pankajschauhan0592@gmail.com"><Mail size={16} /> pankajschauhan0592@gmail.com</a><a href="https://www.linkedin.com/in/pankaj-s-chauhan" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn profile <ExternalLink size={13} /></a></div></div>
            <form className="contact-form" name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleSubmit}>
              <input type="hidden" name="form-name" value="contact" />
              <p hidden><label>Don’t fill this out: <input name="bot-field" /></label></p>
              <label htmlFor="name">Your name</label>
              <input id="name" name="name" type="text" placeholder="Jane Smith" required />
              <label htmlFor="email">Your email</label>
              <input id="email" name="email" type="email" placeholder="jane@company.com" required />
              <label htmlFor="brief">What can I help with?</label>
              <textarea id="brief" name="brief" rows={4} placeholder="A few words about your product or QA challenge…" required />
              <button className="button button-lime" type="submit" disabled={submitStatus === 'submitting'}>{submitStatus === 'submitting' ? 'Saving enquiry…' : submitStatus === 'success' ? 'Enquiry saved' : 'Start the conversation'} <ArrowUpRight size={17} /></button>
              <small>Your enquiry is saved securely and I’ll reply by email.</small>
              {submitStatus === 'success' && <p className="form-status success">Thanks — your enquiry has been saved. I’ll be in touch soon.</p>}
              {submitStatus === 'error' && <p className="form-status error">Couldn’t save this enquiry. Please <a href="mailto:pankajschauhan0592@gmail.com">email me directly</a>.</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap"><div className="footer-brand"><span className="brand-mark"><Sparkles size={15} /></span><span>Pankaj Singh Chauhan</span></div><span>Senior QA Automation Engineer · Noida, India · © {new Date().getFullYear()}</span><div className="footer-socials"><a href="mailto:pankajschauhan0592@gmail.com" aria-label="Email Pankaj"><Mail size={17} /></a><a href="https://www.linkedin.com/in/pankaj-s-chauhan" target="_blank" rel="noreferrer" aria-label="Pankaj on LinkedIn"><Linkedin size={17} /></a></div></footer>
    </div>
  );
}

export default App;
