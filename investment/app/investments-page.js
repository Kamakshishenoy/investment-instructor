const investmentOptions = [
  {
    icon: "📈",
    title: "Stocks",
    subtitle: "Growth-focused equities",
    description:
      "Invest in strong companies with long-term potential and diversified sector exposure.",
    tag: "High growth",
  },
  {
    icon: "🏦",
    title: "Mutual Funds",
    subtitle: "Professionally managed",
    description:
      "A simple way to diversify across assets while relying on expert fund management.",
    tag: "Low effort",
  },
  {
    icon: "📊",
    title: "ETFs",
    subtitle: "Index-based exposure",
    description:
      "Track major indices or sectors with flexible, low-cost investment vehicles.",
    tag: "Diversified",
  },
  {
    icon: "💰",
    title: "Fixed Deposits",
    subtitle: "Stable returns",
    description:
      "Build a low-risk portfolio with predictable interest and capital protection.",
    tag: "Safe",
  },
];

export default function InvestmentsPage() {
  return (
<<<<<<< HEAD
    <main className="wireframe-investment-page">
      <div className="investment-shell">
        <header className="wireframe-header">
          <div className="logo-chip">LOGO</div>
          <button className="contact-btn">CONTACT US</button>
        </header>

        <section className="investment-panel">
          <div className="title-bar">
            <span className="mini-box" />
            <h1>VARIOUS INVESTMENTS</h1>
          </div>

          <div className="field-group">
            <label>BANKS/ORGANISATIONS:</label>
            <div className="search-box" aria-label="Search banks or organisations" />
          </div>

          <div className="field-group">
            <label>VARIOUS SCHEMES:</label>
            <div className="search-box" aria-label="Search various schemes" />
          </div>

          <div className="field-group">
            <label>WHAT EXACTLY IS THIS SCHEME:</label>
            <div className="info-box">
              <button className="info-button">MORE INFORMATION</button>
            </div>
          </div>

          <div className="calculator-block">
            <a href="/calculator" className="calculator-btn-link">
              <button className="calculator-btn">CALCULATOR</button>
            </a>
          </div>
        </section>
      </div>
=======
    <main className="page-shell">
      <header className="topbar">
        <nav className="nav container">
          <div className="brand-wrap">
            <div className="brand-mark">I</div>
            <div className="brand-name">Investment Instructor</div>
          </div>

          <div className="nav-links">
            <a href="/">Home</a>
            <a href="/investments">Investments</a>
            <a href="/news">Latest News</a>
          </div>

          <button className="primary-button small-button">Get Started</button>
        </nav>
      </header>

      <section className="section-wrap">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Various investments</span>
            <h2>Choose the right investment path for your goals.</h2>
          </div>

          <div className="investment-grid">
            {investmentOptions.map((item) => (
              <article key={item.title} className="investment-card">
                <div className="card-icon">{item.icon}</div>
                <div className="card-topline">
                  <h3>{item.title}</h3>
                  <span className="tag">{item.tag}</span>
                </div>
                <p className="muted">{item.subtitle}</p>
                <p>{item.description}</p>
                <button className="text-button">Learn more</button>
              </article>
            ))}
          </div>
        </div>
      </section>
>>>>>>> kamakshi
    </main>
  );
}
