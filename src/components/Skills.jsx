import { useState, useEffect, useRef } from 'react'
import './Skills.css'

const SKILLS = [
  { name: 'HTML',        level: 95, color: '#E34F26', category: 'Frontend' },
  { name: 'CSS',         level: 90, color: '#264DE4', category: 'Frontend' },
  { name: 'C',           level: 88, color: '#A8B9CC', category: 'Languages' },
  { name: 'Python',      level: 80, color: '#3572A5', category: 'Languages' },
  { name: 'JAVA',        level: 75, color: '#B07219', category: 'Languages' },
  { name: 'Stocks Research', level: 90, color: '#10B981', category: 'Finance' },
  { name: 'Trading',     level: 85, color: '#F59E0B', category: 'Finance' },
]

function SkillBar({ skill, visible }) {
  return (
    <div className="skill-item">
      <div className="skill-header">
        <span className="skill-name">{skill.name}</span>
        <span className="skill-pct">{skill.level}%</span>
      </div>
      <div className="skill-track">
        <div
          className="skill-fill"
          style={{
            '--fill-color': skill.color,
            width: visible ? `${skill.level}%` : '0%',
          }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const categories = [...new Set(SKILLS.map(s => s.category))]

  return (
    <div className="container" ref={ref}>
      <div className="section-header">
        <span className="section-label">Technical Expertise</span>
        <h2 className="section-title">My <span className="accent">Skills</span></h2>
        <div className="section-divider" />
      </div>

      <div className="skills-layout">
        {categories.map(cat => (
          <div className="skill-group" key={cat}>
            <h3 className="skill-category">{cat}</h3>
            <div className="skill-bars">
              {SKILLS.filter(s => s.category === cat).map(skill => (
                <SkillBar key={skill.name} skill={skill} visible={visible} />
              ))}
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}
