import './About.css'

const profileImg = new URL('./vishnu1.png', import.meta.url).href;

const STRENGTHS = [
  { icon: '⚡', title: 'Problem Solver',    desc: 'Able to analyse market situations and make smart decisions using logical thinking and research.' },
  { icon: '📈', title: 'Trading Focused',     desc: 'Interested in stock market analysis, trading strategies, and understanding financial trends.' },
  { icon: '🤝', title: 'Self Learner', desc: 'Motivated to learn new skills in trading, finance, and technology every day.' },
  { icon: '📚', title: 'Finance & Market Enthusiast',  desc: 'Continuously learning stock research, technical analysis, and real-world trading concepts.' },
]

export default function About() {
  return (
    <div className="container">
      <div className="section-header">
        <span className="section-label">Who am I</span>
        <h2 className="section-title">About <span className="accent">Me</span></h2>
        <div className="section-divider" />
      </div>

      <div className="about-grid">
        {/* Image */}
        <div className="about-left">
          <div className="about-img-wrap">
            <img
              src={profileImg}
              alt="About Rottela Vishnuvardhan"
              className="about-img"
            />
            <div className="about-img-deco" />
          </div>
        </div>

        {/* Text */}
        <div className="about-right">
          <h3 className="about-heading">
            Passionate student exploring trading and financial markets
          </h3>
          <p className="about-desc">
            I'm Rottela Vishnuvardhan, a student deeply interested in trading, finance, and stock market research. I have basic knowledge of web development and programming, including HTML, CSS, C, Python, and Java, but my main focus is on learning financial analysis, trading strategies, and market behavior. I enjoy continuously improving my knowledge and building skills that help me grow as a trader.
         </p>
          <p className="about-desc">
           When I'm not studying, I spend my time researching stocks, learning trading techniques, and exploring new ways to improve my understanding of financial markets.
           </p>

          <div className="about-goal">
            <span className="goal-label">Career Goal</span>
            <p className="goal-text">
              To become a skilled trader while continuously growing in the field of finance and stock market research, building strong strategies, improving analytical and problem-solving skills, and gaining real-world experience to achieve success in financial markets.
            </p>
          </div>
        </div>
      </div>

      {/* Strengths grid */}
      <div className="strengths-grid">
        {STRENGTHS.map(s => (
          <div className="strength-card card" key={s.title}>
            <div className="strength-icon">{s.icon}</div>
            <h4 className="strength-title">{s.title}</h4>
            <p className="strength-desc">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
