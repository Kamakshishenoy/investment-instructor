import Link from "next/link";
import SiteHeader from "./site-header";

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
      <div className="site-surface">
      <SiteHeader />

      <section className="section-wrap alt-section">
        <div className="container">
          <div className="section-heading news-heading">
            <div>
              <span className="eyebrow">Latest news</span>
              <h2>Stay informed on market trends and investment insights.</h2>
            </div>
            <Link className="secondary-button" href="/investments">
              Explore investments
            </Link>
          </div>

          <div className="news-grid">
            {newsItems.map((item) => (
              <article
                key={item.title}
                id={item.category.toLowerCase().replace(/\s+/g, "-")}
                className="news-card"
              >
                <span className="news-category">{item.category}</span>
                <span className="news-date">{item.date}</span>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      </div>
    </main>
  );
}
