import './Certificates.css'

const CERTS = [
  {
    title:  'AWS Cloud Computing Basics',
    issuer: 'Amazon Web Services',
    year:   '2025',
    color:  '#FF9900',
    icon:   '☁️',
    desc:   'Studied cloud computing fundamentals, AWS services, and basic cloud architecture',
  },
  {
    title:  'NISM Investment Certification',
    issuer: 'National Institute of Securities Markets (NISM)',
    year:   '2025',
    color:  '#1877F2',
    icon:   '📊',
    desc:   'Learned investment basics, stock market concepts, mutual funds, and financial market regulations.',
  },
  {
    title:  'MERN Stack Development',
    issuer: 'Self Learning',
    year:   '2026',
    color:  '#4285F4',
    icon:   '🎨',
    desc:   'Learning MongoDB, Express.js, React.js, and Node.js to build full-stack web applications.',
  },
  {
    title:  'React JS Development',
    issuer: 'Self Learning',
    year:   '2025',
    color:  '#006699',
    icon:   '🐍',
    desc:   'Studying React.js to create modern and responsive user interfaces.',
  },
  {
    title:  'Network & Cloud Security Basics',
    issuer: 'Zscaler / Fortinet Learning',
    year:   '2025',
    color:  '#F0DB4F',
    icon:   '🧩',
    desc:   'Learning cybersecurity, network security, and cloud security concepts.',
  },
]

export default function Certificates() {
  return (
    <div className="container">
      <div className="section-header">
        <span className="section-label">Achievements</span>
        <h2 className="section-title">My <span className="accent">Certificates</span></h2>
        <div className="section-divider" />
      </div>

      <div className="certs-grid">
        {CERTS.map((c, i) => (
          <div
            className="cert-card card"
            key={i}
            style={{ '--cert-color': c.color }}
          >
            <div className="cert-top">
              <span className="cert-icon">{c.icon}</span>
              <span className="cert-year">{c.year}</span>
            </div>
            <h3 className="cert-title">{c.title}</h3>
            <p className="cert-issuer">{c.issuer}</p>
            <p className="cert-desc">{c.desc}</p>
            <div className="cert-bar" />
          </div>
        ))}
      </div>
    </div>
  )
}
