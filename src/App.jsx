import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  AlertCircle, ArrowDown, ArrowDownToLine, ArrowUp, ArrowUpRight, BadgeCheck,
  CheckCircle2, ClipboardList, Code2, PenTool, GitFork, Globe, GraduationCap, BriefcaseBusiness,
  Mail, MapPin, Menu, Moon, Palette, Search, Send, Sparkle, Sun, Trophy, X,
} from 'lucide-react'
import { email, github, linkedin, projects, skills } from './data'
import portrait from './assets/portrait.png'

const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || 'https://contact-api.gihandhanushka.online'

const gmailCompose = 'https://mail.google.com/mail/?' + new URLSearchParams({
  view: 'cm',
  fs: '1',
  to: email,
}).toString()

function buildGmailDraftUrl({ name, email: replyEmail, subject, message }) {
  const params = new URLSearchParams({
    su: subject,
    body: `${message}\n\nFrom: ${name}\nReply to: ${replyEmail}`,
  })
  return gmailCompose + '&' + params.toString()
}

const nav = [
  ['hero', 'Home'], ['about', 'About'], ['portfolio', 'Projects'],
  ['achievements', 'Awards'], ['skills', 'Skills'], ['experience', 'Experience'], ['contact', 'Contact'],
]
const contactLinks = [
  { name: 'GitHub', detail: 'github.com/GihanDhanushka', url: github, icon: GitFork },
  { name: 'LinkedIn', detail: 'Gihan Dhanushka', url: linkedin, icon: BriefcaseBusiness },
  { name: 'Email', detail: email, url: gmailCompose, icon: Mail },
]
const process = [
  [Search, 'Discover', 'Research and requirement analysis.'],
  [ClipboardList, 'Plan', 'Project planning and wireframing.'],
  [PenTool, 'Design', 'High-fidelity UI/UX design.'],
  [Code2, 'Develop', 'Frontend and backend implementation.'],
  [BadgeCheck, 'Test', 'Testing and performance improvements.'],
  [Globe, 'Deliver', 'Deployment and final optimization.'],
]
const services = [
  ['Web development', 'Build websites and web applications around real requirements.'],
  ['Frontend development', 'Create accessible, interactive interfaces.'],
  ['Backend development', 'Develop application logic and integrate APIs.'],
  ['Responsive design', 'Adapt interfaces to different screens and devices.'],
  ['Database design', 'Model and organize application data.'],
  ['Maintenance & support', 'Troubleshoot issues and maintain web applications.'],
]
const palettes = { 'color-1': 'Blue', 'color-2': 'Yellow', 'color-3': 'Teal', 'color-4': 'Indigo', 'color-5': 'Slate', red: 'Red' }
const cv = import.meta.env.BASE_URL + 'gihan-dhanushka-cv.pdf'
const revealItem = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

function ExternalLink({ href, ...props }) {
  const external = href.startsWith('https://') && !href.startsWith('https://mail.google.com/')
  return <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined} {...props} />
}

function Reveal({ children, className, delay = 0 }) {
  const reduced = useReducedMotion()
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 14 }}
    whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: reduced ? 0 : 0.55, delay: reduced ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
}

function Navbar({ theme, setTheme, palette, setPalette }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('hero')
  const [colorsOpen, setColorsOpen] = useState(false)
  const toggle = useRef(null)
  const header = useRef(null)

  useEffect(() => {
    const sections = nav.map(([id]) => document.getElementById(id))
      .sort((a, b) => a.offsetTop - b.offsetTop)
    function onScroll() {
      const current = sections.findLast((section) => section.getBoundingClientRect().top <= 120)
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4
      setActive(bottom ? 'contact' : current?.id ?? 'hero')
    }
    function onEscape(event) {
      if (event.key === 'Escape' && toggle.current?.getAttribute('aria-expanded') === 'true') {
        setOpen(false)
        toggle.current.focus()
      }
      if (event.key === 'Escape') setColorsOpen(false)
    }
    function onOutside(event) {
      if (!header.current?.contains(event.target)) {
        setOpen(false)
        setColorsOpen(false)
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    document.addEventListener('keydown', onEscape)
    document.addEventListener('pointerdown', onOutside)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      document.removeEventListener('keydown', onEscape)
      document.removeEventListener('pointerdown', onOutside)
    }
  }, [])

  return <header className="header" ref={header}>
    <div className="shell masthead">
      <a className="brand" href="#hero" aria-label="Gihan Dhanushka, home"><span>GD<span>.</span></span><span>GIHAN<br />DHANUSHKA</span></a>
      <nav aria-label="Main navigation" id="navigation" className={open ? 'navigation is-open' : 'navigation'}>
        {nav.map(([id, title]) => <a key={id} href={'#' + id}
          aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>
          {title}
          {active === id && <motion.span className="nav-line" layoutId="nav-line" />}
        </a>)}
      </nav>
      <div className="header-actions flex items-center">
        <a className="availability" href="#contact"><i /> Available for projects</a>
        <div className="appearance">
          <button className="icon-button" aria-label="Accent colors" aria-expanded={colorsOpen} onClick={() => setColorsOpen(!colorsOpen)}><Palette size={16} /></button>
          {colorsOpen && <div className="swatches" role="group" aria-label="Accent colors">{Object.entries(palettes).map(([id, name]) =>
            <button key={id} className={'swatch ' + id} aria-label={name} aria-pressed={palette === id} onClick={() => setPalette(id)} />)}</div>}
        </div>
        <button className="icon-button" aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </button>
        <button className="icon-button menu-toggle" ref={toggle} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}
          aria-controls="navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
    </div>
  </header>
}

function Socials() {
  return <div className="socials flex items-center">
    {contactLinks.map(({ name, url, icon: Icon }) => <ExternalLink key={name} href={url} aria-label={name} title={name}><Icon size={17} /></ExternalLink>)}
  </div>
}

function Hero() {
  const reduced = useReducedMotion()
  return <section className="hero" id="hero" aria-labelledby="hero-name">
    <div className="shell hero-stage">
      <div className="hero-word" aria-hidden="true">PORTFOLIO</div>
      <motion.img className="portrait" src={portrait} alt="Illustrated portrait of Gihan Dhanushka"
        fetchPriority="high" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7 }} />
      <div className="hero-shade" aria-hidden="true" />
      <motion.div className="hero-copy" initial={reduced ? false : 'hidden'}
        animate="visible" variants={{ visible: { transition: { staggerChildren: reduced ? 0 : 0.085, delayChildren: reduced ? 0 : 0.1 } } }}>
        <motion.p variants={revealItem} className="signature">Hello, I’m</motion.p>
        <motion.h1 variants={revealItem} id="hero-name">Gihan Dhanushka</motion.h1>
        <motion.p variants={revealItem} className="hero-role">Software Developer<br /><span>UI/UX Designer</span></motion.p>
        <motion.p variants={revealItem} className="hero-description">Passionate Information Systems undergraduate focused on creating modern digital experiences, intuitive user interfaces, and innovative software solutions.</motion.p>
        <motion.div variants={revealItem} className="hero-buttons flex flex-wrap">
          <a className="button primary" href="#portfolio">View my projects <ArrowUpRight size={16} /></a>
          <a className="button outline" download href={cv}>Download CV <ArrowDownToLine size={15} /></a>
        </motion.div>
        <motion.div variants={revealItem}><Socials /></motion.div>
      </motion.div>
      <aside className="hero-aside">
        <Sparkle className="hero-spark" size={33} strokeWidth={1} aria-hidden="true" />
        <ul>
          <li>Software Development</li>
          <li>Interface Design</li>
          <li>System Analysis</li>
        </ul>
        <p><MapPin size={14} /> Based in Sri Lanka</p>
      </aside>
      <a href="#portfolio" className="scroll-link" aria-label="Scroll to selected projects"><ArrowDown size={16} /></a>
    </div>
  </section>
}

function ProjectCard({ project, index }) {
  const reduced = useReducedMotion()
  const { name, type, image, repo, demo, description, tags } = project
  return <Reveal delay={0.045 * (index % 4)} className="project-entry">
    <motion.article className="project" whileHover={reduced ? undefined : { y: -5 }}
      transition={{ type: 'spring', stiffness: 260, damping: 25 }}>
      <div className="project-preview">
        <img src={image} width={1152} height={648} loading="lazy" decoding="async" alt="" />
      </div>
      <div className="project-body">
        <div className="project-title">
          <h3>{name}</h3>
          <span className="project-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <p className="project-type">{type}</p>
        <p className="project-description">{description}</p>
        <ul className="tags">{tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        {(repo || demo) && <div className="project-links">
          {repo && <ExternalLink href={repo} aria-label={name + ' on GitHub'}>View on GitHub <ArrowUpRight size={15} /></ExternalLink>}
          {demo && <ExternalLink href={demo}>Live demo <ArrowUpRight size={15} /></ExternalLink>}
        </div>}
      </div>
    </motion.article>
  </Reveal>
}

function Projects() {
  return <section className="shell section projects" id="portfolio">
    <div className="section-heading"><h2>Selected Projects</h2></div>
    <div className="project-grid">
      {projects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} />)}
    </div>
  </section>
}

function Achievements() {
  return <section className="shell section achievements" id="achievements" aria-labelledby="achievements-title">
    <div className="section-heading"><h2 id="achievements-title">Achievements</h2></div>
    <Reveal>
      <article className="achievement-card">
        <div className="achievement-award">
          <Trophy size={38} strokeWidth={1.3} aria-hidden="true" />
          <p>1st Runner-Up</p>
          <span>Team Shadow Sense</span>
        </div>
        <div className="achievement-copy">
          <h3>Aurora 2026</h3>
          <p className="achievement-level">University Level Competition</p>
          <p>Our team, Shadow Sense, secured 1st Runner-Up at Aurora 2026. I’m proud to share this milestone and grateful to have achieved it together as a team.</p>
          <p className="achievement-organizer">Organized by the Computer Science Association (CSA) at the University of Sri Jayewardenepura.</p>
        </div>
      </article>
    </Reveal>
  </section>
}

function About() {
  return <section className="section shell about" id="about">
    <Reveal className="about-layout">
      <div><h2 className="eyebrow">About Me</h2><p className="display about-display">Curious by nature.<br /><em>Practical by design.</em></p></div>
      <div className="about-copy">
        <p>I’m an Information Systems undergraduate at Sabaragamuwa University of Sri Lanka. I’m interested in software development, database management, and system analysis, especially how they come together to solve real problems.</p>
        <p>I bring UI/UX design into my development work, using wireframes and prototypes to explore how an interface should work before I build it.</p>
        <details id="services"><summary>Development & design services</summary>
          <dl className="services">{services.map(([title, detail]) => <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>)}</dl>
        </details>
      </div>
    </Reveal>
  </section>
}

function Practice() {
  const reduced = useReducedMotion()
  return <div className="practice">
    <div className="shell practice-grid">
      <section className="skills section" id="skills">
        <Reveal>
          <h2 className="eyebrow">Education & Technical Skills</h2>
          <div className="education"><GraduationCap size={24} /><div><h3>BSc in Information Systems</h3><p>Sabaragamuwa University of Sri Lanka</p></div></div>
          <div className="skill-groups">{Object.entries(skills).map(([category, items]) => <div key={category}>
            <h3>{category}</h3><ul className="tags">{items.map((skill) => <li key={skill}>{skill}</li>)}</ul>
          </div>)}</div>
        </Reveal>
      </section>
      <section className="process section" id="experience">
        <h2 className="eyebrow">My Work Process</h2>
          <motion.ol initial={reduced ? false : 'hidden'} whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ visible: { transition: { staggerChildren: reduced ? 0 : 0.1 } } }}>
            {process.map(([Icon, title, detail]) => <motion.li key={title} variants={revealItem}>
            <span className="process-icon"><Icon size={17} /></span><div><h3>{title}</h3><p>{detail}</p></div>
          </motion.li>)}</motion.ol>
      </section>
      <aside className="quote section" aria-labelledby="design-approach-title">
        <Reveal>
          <h2 className="eyebrow" id="design-approach-title">My Approach</h2>
          <p className="quote-statement">Thoughtful design.<br /><span>Purposeful code.</span></p>
          <p className="quote-description">I turn complex requirements into clear interfaces and practical software, with care for the people who use them.</p>
          <a className="quote-link" href="#portfolio">Explore my work <ArrowUpRight size={17} /></a>
        </Reveal>
      </aside>
    </div>
  </div>
}

function Laptop() {
  return <div className="laptop" aria-hidden="true">
    <div className="laptop-screen">
      <div className="laptop-page">
        <div className="mini-nav"><b>GD.</b><span>AVAILABLE FOR PROJECTS</span></div>
        <div className="mini-word">PORTFOLIO</div>
        <img src={portrait} alt="" loading="lazy" />
        <div className="mini-copy"><span>Hello, I’m</span><strong>GIHAN DHANUSHKA</strong><small>SOFTWARE DEVELOPER / UI/UX DESIGNER</small></div>
      </div>
    </div>
    <div className="laptop-base"><span /></div>
  </div>
}

function Contact() {
  const [status, setStatus] = useState({ type: 'idle', message: '', fallbackUrl: '' })
  const submitting = status.type === 'submitting'

  async function sendMessage(event) {
    event.preventDefault()
    if (submitting) return

    const form = event.currentTarget
    const data = new FormData(form)
    const payload = {
      name: String(data.get('name') || '').trim(),
      email: String(data.get('email') || '').trim(),
      subject: String(data.get('subject') || '').trim(),
      message: String(data.get('message') || '').trim(),
      website: String(data.get('website') || '').trim(),
    }

    if (!payload.name || !payload.email || !payload.subject || !payload.message) {
      setStatus({ type: 'error', message: 'Please fill in all fields.', fallbackUrl: '' })
      return
    }

    const fallbackUrl = buildGmailDraftUrl(payload)

    if (!contactEndpoint) {
      setStatus({
        type: 'error',
        message: 'Email service endpoint is not configured yet (VITE_CONTACT_ENDPOINT).',
        fallbackUrl,
      })
      return
    }

    setStatus({ type: 'submitting', message: 'Sending your message...', fallbackUrl: '' })

    try {
      const response = await fetch(contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      let body = null
      try {
        body = await response.json()
      } catch {
        body = null
      }

      if (!response.ok || body?.ok === false) {
        setStatus({
          type: 'error',
          message: body?.error || 'Could not send your message right now.',
          fallbackUrl,
        })
        return
      }

      form.reset()
      setStatus({
        type: 'success',
        message: 'Thank you for your message! I will get back to you soon.',
        fallbackUrl: '',
      })
    } catch {
      setStatus({
        type: 'error',
        message: 'Network error while sending your message.',
        fallbackUrl,
      })
    }
  }

  return <footer id="contact" className="contact">
    <div className="shell section">
      <Reveal className="contact-hero">
        <div className="contact-intro">
          <p className="eyebrow">Get in touch</p>
          <h2 className="display">Let’s Work<br />Together<span>.</span></h2>
          <p className="contact-lead">I’m always interested in exciting projects, creative collaborations, and new opportunities. Let’s build something amazing together.</p>
          <div className="hero-buttons flex flex-wrap">
            <ExternalLink className="button primary" href={gmailCompose}>Contact me <ArrowUpRight size={15} /></ExternalLink>
            <a className="button outline" href={cv} download>Download CV <ArrowDownToLine size={15} /></a>
          </div>
        </div>
        <Laptop />
      </Reveal>

      <Reveal delay={0.08} className="contact-panel">
        <aside className="contact-sidebar" aria-label="Direct contact channels">
          <div>
            <p className="eyebrow">Direct Channels</p>
            <h3>Reach out directly</h3>
            <p className="contact-sidebar-copy">Prefer email or social? Connect through any channel below or send a message using the form.</p>
          </div>
          <address className="contact-channels">
            {[contactLinks[2], ...contactLinks.slice(0, 2)].map(({ name, detail, url, icon: Icon }) =>
              <ExternalLink key={name} href={url} className="contact-channel">
                <span className="contact-channel-icon"><Icon size={17} /></span>
                <span className="contact-channel-text"><small>{name}</small><strong>{detail}</strong></span>
                <ArrowUpRight className="contact-channel-arrow" size={14} aria-hidden="true" />
              </ExternalLink>)}
            <div className="contact-channel is-static">
              <span className="contact-channel-icon"><MapPin size={17} /></span>
              <span className="contact-channel-text"><small>Location</small><strong>Sri Lanka</strong></span>
            </div>
          </address>
        </aside>

        <div className="contact-form-wrap">
          <div className="contact-form-head">
            <p className="eyebrow">Send a message</p>
            <h3>Write a message</h3>
            <p className="contact-help">Delivered straight to <span>{email}</span>.</p>
          </div>
          <form onSubmit={sendMessage} className="contact-form">
            <label>Name<input name="name" placeholder="Your name" autoComplete="name" maxLength={120} required /></label>
            <label>Your email<input type="email" name="email" placeholder="you@example.com" autoComplete="email" maxLength={254} required /></label>
            <label>Subject<input name="subject" placeholder="Project inquiry or collaboration" maxLength={200} required /></label>
            <label>Message<textarea name="message" rows="4" placeholder="Tell me about your project or idea..." maxLength={5000} required /></label>
            <input className="contact-honeypot" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div className="contact-actions">
              <button type="submit" className="button primary" disabled={submitting}>
                {submitting ? 'Sending...' : 'Send message'} <Send size={14} />
              </button>
            </div>
            {status.message && (
              <p role="status" className={`contact-status is-${status.type}`}>
                {status.type === 'success' && <CheckCircle2 size={15} aria-hidden="true" />}
                {status.type === 'error' && <AlertCircle size={15} aria-hidden="true" />}
                <span>
                  {status.message}
                  {status.fallbackUrl && (
                    <> <ExternalLink href={status.fallbackUrl}>Open Gmail draft instead</ExternalLink></>
                  )}
                </span>
              </p>
            )}
          </form>
        </div>
      </Reveal>

      <div className="footer-bar"><span>© {new Date().getFullYear()} Gihan Dhanushka</span><a href="#hero">Back to top <ArrowUp size={16} /></a></div>
    </div>
  </footer>
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark')
  const [palette, setPalette] = useState(() => {
    const saved = localStorage.getItem('selectedColor')
    return Object.hasOwn(palettes, saved) ? saved : 'red'
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.dataset.palette = palette
    localStorage.setItem('portfolio-theme', theme)
    localStorage.setItem('selectedColor', palette)
  }, [theme, palette])

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navbar theme={theme} setTheme={setTheme} palette={palette} setPalette={setPalette} />
    <main id="main"><Hero /><Projects /><Achievements /><About /><Practice /></main>
    <Contact />
  </>
}
