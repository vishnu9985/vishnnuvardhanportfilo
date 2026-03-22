import './Education.css'

const EDUCATION = [
  {
    degree:      'B.Tech in Computer Science & Engineering',
    institution: 'Srinivasa Ramanujan Institute of Technology',
    year:        '2023 – 2027',
    grade:       'CGPA: 8.15 / 10',
    badge:       '🎓',
    desc:        'Focused on Full stack Development.',
  },
  {
    degree:      'Higher Secondary (12th Grade — Science)',
    institution: 'Swami Vivekananda Junior College',
    year:        '2021 – 2023',
    grade:       'Score: 93.2%',
    badge:       '🏫',
    desc:        'Mathematics, Physics and Chemistry',
  },
  {
    degree:      'Secondary School (10th Grade)',
    institution: 'Zilla Parishad High School ',
    year:        '2020 – 2021',
    grade:       'Score: 98.7%',
    badge:       '📘',
    desc:        'General Education with strong foundation in core subjects.',
  },
]

export default function Education() {
  return (
    <div className="container">
      <div className="section-header">
        <span className="section-label">Academic Background</span>
        <h2 className="section-title">My <span className="accent">Education</span></h2>
        <div className="section-divider" />
      </div>

      <div className="edu-timeline">
        {EDUCATION.map((edu, i) => (
          <div className="edu-item" key={i}>
            {/* Left: dot + connector */}
            <div className="edu-line-col">
              <div className="edu-dot">{edu.badge}</div>
              {i < EDUCATION.length - 1 && <div className="edu-connector" />}
            </div>

            {/* Right: card */}
            <div className="edu-card card">
              <div className="edu-card-top">
                <div className="edu-info">
                  <h3 className="edu-degree">{edu.degree}</h3>
                  <p className="edu-institution">{edu.institution}</p>
                </div>
                <div className="edu-meta">
                  <span className="edu-year">{edu.year}</span>
                  <span className="edu-grade">{edu.grade}</span>
                </div>
              </div>
              <p className="edu-desc">{edu.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
