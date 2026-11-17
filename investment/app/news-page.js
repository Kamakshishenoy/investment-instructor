const newsItems = [
  {
    category: "Market Update",
    date: "Nov 15, 2026",
    title: "Global markets show positive momentum as investors rotate into quality sectors.",
    summary:
      "Analysts point to resilient earnings and easing inflation as reasons for renewed confidence.",
  },
  {
    category: "Strategy",
    date: "Nov 12, 2026",
    title: "How to balance risk and returns with a long-term portfolio allocation plan.",
    summary:
      "A practical guide to combining equity, debt, and diversified assets for steadier growth.",
  },
  {
    category: "Insights",
    date: "Nov 10, 2026",
    title: "What investors should watch in the next quarter as rates stabilize.",
    summary:
      "From inflation trends to corporate earnings, key indicators can help shape timely decisions.",
  },
];

export default function NewsPage() {
  return (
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

      <section className="section-wrap alt-section">
        <div className="container">
          <div className="section-heading news-heading">
            <div>
              <span className="eyebrow">Latest news</span>
              <h2>Stay informed on market trends and investment insights.</h2>
            </div>
            <button className="secondary-button">View all articles</button>
          </div>

          <div className="news-grid">
            {newsItems.map((item) => (
              <article key={item.title} className="news-card">
                <span className="news-category">{item.category}</span>
                <span className="news-date">{item.date}</span>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <a href="#" className="news-link">
                  Read article →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
