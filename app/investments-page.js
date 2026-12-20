import Link from "next/link";
import SiteHeader from "./site-header";

const investmentOptions = [
  {
    icon: "📈",
    title: "Stocks",
    subtitle: "Growth-focused equities",
    description:
      "Invest in strong companies with long-term potential and diversified sector exposure.",
    tag: "High growth",
    actionHref: "/calculator?category=stocks",
    actionLabel: "View sample returns",
  },
  {
    icon: "🏦",
    title: "Mutual Funds",
    subtitle: "Professionally managed",
    description:
      "A simple way to diversify across assets while relying on expert fund management.",
    tag: "Low effort",
    actionHref: "/calculator?category=mutual-funds",
    actionLabel: "View sample returns",
  },
  {
    icon: "📊",
    title: "ETFs",
    subtitle: "Index-based exposure",
    description:
      "Track major indices or sectors with flexible, low-cost investment vehicles.",
    tag: "Diversified",
    actionHref: "/calculator?category=etfs",
    actionLabel: "View sample returns",
  },
  {
    icon: "💰",
    title: "Fixed Deposits",
    subtitle: "Stable returns",
    description:
      "Build a low-risk portfolio with predictable interest and capital protection.",
    tag: "Lower risk",
    actionHref: "/calculator?category=fixed-deposits",
    actionLabel: "View rates & calculate",
  },
];

export default function InvestmentsPage() {
  return (
    <main className="page-shell">
      <div className="site-surface">
        <SiteHeader />
        <section className="section-wrap">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">Various investments</span>
              <h1>Choose an investment path that fits your goals.</h1>
              <p className="page-intro">
                Explore each investment path to view sample annual-return data
                or compare published bank fixed-deposit rates.
              </p>
            </div>

            <div className="investment-grid">
              {investmentOptions.map((item) => (
                <article key={item.title} className="investment-card">
                  <div className="card-icon" aria-hidden="true">
                    {item.icon}
                  </div>
                  <div className="card-topline">
                    <h2>{item.title}</h2>
                    <span className="tag">{item.tag}</span>
                  </div>
                  <p className="muted">{item.subtitle}</p>
                  <p>{item.description}</p>
                  <Link
                    className="text-button"
                    href={item.actionHref || "/calculator"}
                  >
                    {item.actionLabel || "Estimate returns"}
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
