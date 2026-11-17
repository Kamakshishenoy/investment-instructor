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
    </main>
  );
}
