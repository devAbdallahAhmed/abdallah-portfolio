import { useEffect, useRef, useState } from 'react'
import { profile, stats, projects, skillGroups, learning, journey } from './data.js'

/* ---------- helpers ---------- */

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M7 17L17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.53-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 1.28 1.06 1.1 2.16 0 1.55-.01 1.08-.01 2.45 0 1.76.01 1.19.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
)

const LinkedinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.72C24 .77 23.2 0 22.22 0Z" />
  </svg>
)

/* ---------- terminal hero card ---------- */

const TERM_LINES = [
  { type: 'cmd', text: 'whoami' },
  { type: 'out', text: 'abdallah-ahmed — backend developer, cairo' },
  { type: 'cmd', text: 'php artisan route:list --path=api | wc -l' },
  { type: 'out', text: '50+ endpoints · sanctum · rbac · kyc' },
  { type: 'cmd', text: 'curl -s api/marketplace/health' },
  { type: 'json', text: '{ "status": 200, "payments": ["stripe", "paypal"], "cache": "redis (in progress)" }' },
]

function Terminal() {
  const [shown, setShown] = useState(0)
  const [typed, setTyped] = useState('')
  const timer = useRef(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setShown(TERM_LINES.length)
      return
    }
    let line = 0
    let char = 0
    const step = () => {
      if (line >= TERM_LINES.length) return
      const current = TERM_LINES[line]
      if (current.type === 'cmd') {
        char += 1
        setTyped(current.text.slice(0, char))
        if (char < current.text.length) {
          timer.current = setTimeout(step, 34)
        } else {
          timer.current = setTimeout(() => {
            setShown(line + 1)
            setTyped('')
            line += 1
            char = 0
            step()
          }, 260)
        }
      } else {
        setShown(line + 1)
        line += 1
        timer.current = setTimeout(step, 420)
      }
    }
    timer.current = setTimeout(step, 500)
    return () => clearTimeout(timer.current)
  }, [])

  const typingLine = TERM_LINES[shown]

  return (
    <div className="terminal" aria-label="Terminal showing a short profile summary">
      <div className="term-head">
        <span className="dot red" /><span className="dot amber" /><span className="dot green" />
        <span className="term-title">abdallah@laravel: ~/marketplace</span>
      </div>
      <div className="term-body">
        {TERM_LINES.slice(0, shown).map((l, i) =>
          l.type === 'cmd' ? (
            <p key={i} className="t-line"><span className="t-prompt">$</span> {l.text}</p>
          ) : (
            <p key={i} className={`t-line ${l.type}`}>{l.text}</p>
          ),
        )}
        {typingLine?.type === 'cmd' && (
          <p className="t-line"><span className="t-prompt">$</span> {typed}<span className="cursor" /></p>
        )}
        {shown >= TERM_LINES.length && (
          <p className="t-line"><span className="t-prompt">$</span> <span className="cursor" /></p>
        )}
      </div>
    </div>
  )
}

/* ---------- sections ---------- */

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <a className="logo" href="#top">abdallah<span className="accent">.dev</span></a>
      <nav aria-label="Sections">
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#journey">Journey</a>
        <a className="nav-cta" href="#contact">Contact</a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="status"><span className="pulse" /> {profile.status} · {profile.location}</p>
          <h1>{profile.name}</h1>
          <p className="role">{profile.role} <span className="accent">— {profile.stack}</span></p>
          <p className="intro">{profile.intro}</p>
          <div className="hero-actions">
            <a className="btn primary" href="#projects">View projects</a>
            <a className="btn ghost" href={`mailto:${profile.email}`}>Get in touch</a>
            <span className="socials">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
            </span>
          </div>
        </div>
        <div className="hero-term">
          <Terminal />
          <div className="float-chip chip-a">POST /api/orders <b>201</b></div>
          <div className="float-chip chip-b">kyc.status = <b>approved</b></div>
        </div>
      </div>
      <dl className="stats reveal">
        {stats.map((s) => (
          <div key={s.label}>
            <dt>{s.value}</dt>
            <dd>{s.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function SectionHead({ index, title, sub }) {
  return (
    <div className="section-head reveal">
      <p className="kicker"><span className="accent">{index}</span> — {title}</p>
      {sub && <h2>{sub}</h2>}
    </div>
  )
}

function Projects() {
  const [featured, ...rest] = projects
  return (
    <section className="section" id="projects">
      <SectionHead index="01" title="Projects" sub="Things I've built and shipped" />
      <article className="project featured reveal">
        <div className="project-main">
          <p className="featured-tag">Featured project</p>
          <h3>{featured.title}</h3>
          <p className="tagline">{featured.tagline}</p>
          <p className="desc">{featured.description}</p>
          <ul className="points">
            {featured.points.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <div className="project-links">
            {featured.links.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noreferrer">{l.label} <Arrow /></a>
            ))}
          </div>
        </div>
        <div className="project-side">
          <p className="side-label">Request flow</p>
          <ol className="flow">
            {featured.flow.map((f, i) => (
              <li key={f}><span>{String(i + 1).padStart(2, '0')}</span>{f}</li>
            ))}
          </ol>
          <div className="tech">
            {featured.tech.map((t) => <span key={t}>{t}</span>)}
          </div>
        </div>
      </article>
      <div className="project-grid">
        {rest.map((p) => (
          <article className="project reveal" key={p.title}>
            <h3>{p.title}</h3>
            <p className="tagline">{p.tagline}</p>
            <p className="desc">{p.description}</p>
            <div className="tech">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
            <div className="project-links">
              {p.links.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noreferrer">{l.label} <Arrow /></a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="section" id="skills">
      <SectionHead index="02" title="Skills" sub="The stack I work with" />
      <div className="skill-grid">
        {skillGroups.map((g) => (
          <div className="skill-card reveal" key={g.title}>
            <h3>{g.title}</h3>
            <div className="tech big">{g.skills.map((s) => <span key={s}>{s}</span>)}</div>
          </div>
        ))}
      </div>
      <p className="learning reveal"><span className="t-prompt">$</span> {learning}</p>
    </section>
  )
}

function Journey() {
  return (
    <section className="section" id="journey">
      <SectionHead index="03" title="Journey" sub="Education & training" />
      <ol className="timeline">
        {journey.map((j) => (
          <li className="reveal" key={j.title}>
            <p className="period">{j.period}</p>
            <div>
              <h3>{j.title}</h3>
              <p className="place">{j.place}</p>
              <p className="note">{j.note}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Contact() {
  return (
    <section className="section contact" id="contact">
      <SectionHead index="04" title="Contact" />
      <h2 className="contact-big reveal">
        Have a backend role<br />or internship in mind?
      </h2>
      <p className="contact-sub reveal">
        I'm looking for a backend internship or fresh-grad role where I can work on real
        Laravel systems. The fastest way to reach me is email.
      </p>
      <a className="btn primary big reveal" href={`mailto:${profile.email}`}>{profile.email}</a>
      <div className="contact-grid reveal">
        <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>
          <span>Phone</span><b>{profile.phone}</b>
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          <span>LinkedIn</span><b>in/devabdallah-ahmed</b>
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer">
          <span>GitHub</span><b>devAbdallahAhmed</b>
        </a>
        <div>
          <span>Location</span><b>{profile.location}</b>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <footer>
        <p>© {new Date().getFullYear()} {profile.name} · Built with React · {profile.location}</p>
      </footer>
    </>
  )
}
