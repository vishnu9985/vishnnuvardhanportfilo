import { useState, useEffect } from 'react'
import './Navbar.css'

const NAV_LINKS = [
  { label: 'Home',      id: 'home' },
  { label: 'About',     id: 'about' },
  { label: 'Education', id: 'education' },
  { label: 'Foundation Companies', id: 'foundation' },
  { label: 'Certificates', id: 'certificates' },
  { label: 'Skills',       id: 'skills' },
  { label: 'Projects',     id: 'projects' },
  { label: 'Contact',      id: 'contact' },
]

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [active,    setActive]    = useState('home')
  const [menuOpen,  setMenuOpen]  = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)

      const offsets = NAV_LINKS.map(l => {
        const el = document.getElementById(l.id)
        return el ? { id: l.id, top: el.getBoundingClientRect().top } : null
      }).filter(Boolean)

      const current = offsets.filter(o => o.top <= 100).pop()
      if (current) setActive(current.id)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setActive(id)
    setMenuOpen(false)
  }

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar-inner">
        {/* Logo */}
        <button className="navbar-logo" onClick={() => scrollTo('home')}>
          <span className="logo-bracket">&lt;</span>
          AM
          <span className="logo-bracket">/&gt;</span>
        </button>

        {/* Desktop links */}
        <ul className="navbar-links">
          {NAV_LINKS.map(l => (
            <li key={l.id}>
              <button
                className={`nav-link ${active === l.id ? 'nav-link--active' : ''}`}
                onClick={() => scrollTo(l.id)}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button
          className={`hamburger ${menuOpen ? 'hamburger--open' : ''}`}
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`mobile-drawer ${menuOpen ? 'mobile-drawer--open' : ''}`}>
        <ul>
          {NAV_LINKS.map((l, i) => (
            <li key={l.id}>
              <button
                className={`mobile-link ${active === l.id ? 'mobile-link--active' : ''}`}
                onClick={() => scrollTo(l.id)}
              >
                <span className="mobile-link-idx">0{i + 1}</span>
                {l.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
