import './Home.css'

const avatarImg = new URL('./vishnu2.png', import.meta.url).href;

export default function Home() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className="home-wrapper">
      <div className="home-blob home-blob--1" />
      <div className="home-blob home-blob--2" />

      <div className="container home-container">
        {/* ── Text side ── */}
        <div className="home-text">
<span className="home-greeting fade-up" style={{ animationDelay: '0.1s' }}>
            👋 Hi there, I'm
          </span>

          <h1 className="home-name fade-up" style={{ animationDelay: '0.2s' }}>
            Rottela<br />
            <span className="name-accent">Vishnuvardhan</span>
          </h1>

          <div className="home-roles fade-up" style={{ animationDelay: '0.35s' }}>
            <span className="role-tag">Full-Stack Developer</span>
            <span className="role-sep">|</span>
            <span className="role-tag">Finance & Trading Enthusiast</span>
          </div>

          <p className="home-bio fade-up" style={{ animationDelay: '0.45s' }}>
            I craft fast, beautiful web experiences — from pixel-perfect interfaces
            to scalabI create clean and responsive web pages using HTML and CSS, with programming knowledge in C, Python, and Java. Along with technology, I have strong interest in finance, stock market research, and trading. I enjoy learning new skills and building projects that improve both my coding and financial knowledge.le back-end systems. Passionate about clean code and elegant design.
          </p>

          <div className="home-actions fade-up" style={{ animationDelay: '0.6s' }}>
            <a className="btn btn-primary" href="/resume.pdf" download>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download Resume
            </a>
            <button className="btn btn-outline" onClick={() => scrollTo('contact')}>
              Contact Me
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>

        </div>

        {/* ── Avatar side ── */}

        <div className="home-avatar-wrap fade-up" style={{ animationDelay: '0.5s' }}>
          <div className="avatar-ring" />
          <div className="avatar-box">
            <img
              src={avatarImg}
              alt="Vishnuvardhan avatar"
              className="avatar-img"
            />
          </div>
          <div className="avatar-badge">
            <span className="badge-dot" />
            Available for hire
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="scroll-hint">
        <span>scroll</span>
        <div className="scroll-line" />
      </div>
    </div>
  )
}
