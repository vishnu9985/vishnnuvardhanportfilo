import { useState } from 'react'
import './Projects.css'

const PROJECTS = [
  {
    title:  'DevFlow — AI Code Review',
    desc:   'An AI-powered code review platform that analyses PRs in real-time, flags bugs, and suggests improvements using GPT-4 with fine-tuned prompts.',
    tech:   ['React', 'Node.js', 'OpenAI API', 'MongoDB', 'Docker'],
    tag:    'Full-Stack',
    color:  '#5c8fff',
    emoji:  '🤖',
    live:   '#',
    repo:   '#',
  },
  {
    title:  'ShopSphere — E-Commerce',
    desc:   'Feature-complete e-commerce platform with product management, cart, Stripe payments, real-time inventory, and an admin dashboard.',
    tech:   ['Next.js', 'Stripe', 'PostgreSQL', 'Prisma', 'Tailwind'],
    tag:    'Full-Stack',
    color:  '#ff5c5c',
    emoji:  '🛍️',
    live:   '#',
    repo:   '#',
  },
  {
    title:  'AtmosCast — Weather PWA',
    desc:   'Elegant weather PWA with geolocation, 7-day forecasts, radar maps, hourly charts, and push notification alerts.',
    tech:   ['React', 'OpenWeather API', 'Chart.js', 'PWA', 'CSS3'],
    tag:    'Frontend',
    color:  '#00e5c3',
    emoji:  '🌤️',
    live:   '#',
    repo:   '#',
  },
  {
    title:  'NoteNest — Real-time Notes',
    desc:   'Collaborative markdown note-taking app with real-time sync via WebSockets, folder organisation, and live Markdown preview.',
    tech:   ['React', 'Socket.io', 'Express', 'MongoDB'],
    tag:    'Full-Stack',
    color:  '#ffd95c',
    emoji:  '📝',
    live:   '#',
    repo:   '#',
  },
  {
    title:  'DataPulse — Analytics Dashboard',
    desc:   'Responsive analytics dashboard with interactive charts, CSV import/export, dark/light theme, and customisable widgets.',
    tech:   ['React', 'D3.js', 'Recharts', 'REST API', 'TypeScript'],
    tag:    'Frontend',
    color:  '#b05cff',
    emoji:  '📊',
    live:   '#',
    repo:   '#',
  },
  {
    title:  'LinkVault — URL Shortener',
    desc:   'High-performance URL shortener with custom aliases, click analytics, QR code generation, and expiry controls.',
    tech:   ['Node.js', 'Redis', 'PostgreSQL', 'Express', 'React'],
    tag:    'Backend',
    color:  '#ff9c5c',
    emoji:  '🔗',
    live:   '#',
    repo:   '#',
  },
]

const FILTER_TAGS = ['All', 'Full-Stack', 'Frontend', 'Backend']

/* ── Icons ── */
function IconExternal() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}
function IconGithub() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
    </svg>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')

  const filtered = filter === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.tag === filter)

  return (
    <div className="container">
      <div className="section-header">
        <span className="section-label">What I've Built</span>
        <h2 className="section-title">My <span className="accent">Projects</span></h2>
        <div className="section-divider" />
      </div>

      {/* Filter tabs */}
      <div className="project-filters">
        {FILTER_TAGS.map(tag => (
          <button
            key={tag}
            className={`filter-btn ${filter === tag ? 'filter-btn--active' : ''}`}
            onClick={() => setFilter(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="projects-grid">
        {filtered.map((p, i) => (
          <div
            className="project-card card"
            key={i}
            style={{ '--proj-color': p.color }}
          >
            <div className="project-top">
              <span className="project-emoji">{p.emoji}</span>
              <span className="project-tag">{p.tag}</span>
            </div>

            <h3 className="project-title">{p.title}</h3>
            <p className="project-desc">{p.desc}</p>

            <div className="project-tech">
              {p.tech.map(t => (
                <span className="tech-chip" key={t}>{t}</span>
              ))}
            </div>

            <div className="project-links">
              <a href={p.live} className="proj-link proj-link--live"
                target="_blank" rel="noreferrer">
                <IconExternal /> Live Demo
              </a>
              <a href={p.repo} className="proj-link proj-link--repo"
                target="_blank" rel="noreferrer">
                <IconGithub /> Source
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
