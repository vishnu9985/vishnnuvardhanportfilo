import './Foundation.css'
const avatarImg1 = new URL('./logo.jpeg', import.meta.url).href;
const avatarImg = new URL('./logo1.ico', import.meta.url).href;
const FOUNDATION_COMPANIES = [
  {
    title:  'TradeClerk',
    issuer: 'Founder & CEO',
    year:   '2025',
    color:  '#FF6B35',
    image:  avatarImg,
    desc:   'Trading platform - Stock trading, options, futures, technical analysis tools.',
  },
  {
    title:  'MacroMind Insights',
    issuer: 'Founder & CEO',
    year:   '2026',
    color:  '#28A745',
    image:  avatarImg1,
    desc:   'Research platform for stocks, sectors, IPOs, economy reports creation and analysis.',
  },
]

export default function Foundation() {
  return (
    <div className="container">
      <div className="section-header">
        <span className="section-label">Foundation Companies</span>
        <h2 className="section-title">My <span className="accent">Foundation Companies</span></h2>
        <div className="section-divider" />
      </div>

      <div className="foundation-timeline">
        <div className="foundation-line" />
        {FOUNDATION_COMPANIES.map((company, i) => (
          <div
            className="foundation-item"
            key={i}
            style={{ '--company-color': company.color }}
          >
            <div className="foundation-dot">
              <img src={company.image} alt={company.title} className="foundation-img" />
            </div>
            <div className="foundation-content">
              <div className="foundation-header">
                <span className="foundation-year">{company.year}</span>
                <h3 className="foundation-title">{company.title}</h3>
                <p className="foundation-role">{company.issuer}</p>
              </div>
              <p className="foundation-desc">{company.desc}</p>
              <div className="foundation-tags">
                <span className="foundation-tag">Trading</span>
                <span className="foundation-tag">Stocks</span>
                <span className="foundation-tag">IPOs</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
