import Link from "next/link";
import SiteHeader from "./site-header";
import MarketSnapshot from "@/components/market/MarketSnapshot";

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
		tag: "Safe",
		actionHref: "/calculator?category=fixed-deposits",
		actionLabel: "View rates & calculate",
	},
];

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

export default function Home() {
	return (
		<main className="page-shell">
			<div className="site-surface">
				<SiteHeader />

				<section className="hero container">
					<div className="hero-copy">
						<span className="eyebrow">Smart investing starts here</span>
						<h1>Build wealth with clarity, strategy, and confidence.</h1>
						<p>
							Discover investment opportunities, learn practical finance principles,
							and stay informed with market updates designed for everyday investors.
						</p>

						<div className="hero-actions">
							<Link className="primary-button" href="/investments">
								Explore Investments
							</Link>
							<Link className="secondary-button" href="/news">
								See Latest News
							</Link>
						</div>

						<div className="metrics">
							<div>
								<strong>25K+</strong>
								<span>Investors guided</span>
							</div>
							<div>
								<strong>4.9/5</strong>
								<span>User satisfaction</span>
							</div>
							<div>
								<strong>120+</strong>
								<span>Learning resources</span>
							</div>
						</div>
					</div>

					<div className="hero-visual" aria-label="Portfolio overview">
						<div className="chart-card main-card">
							<div className="card-head">
								<span>Portfolio Growth</span>
								<span className="growth-pill">+18.4%</span>
							</div>

							<div className="chart-bars">
								<span style={{ height: "36%" }} />
								<span style={{ height: "52%" }} />
								<span style={{ height: "48%" }} />
								<span style={{ height: "72%" }} />
								<span style={{ height: "68%" }} />
								<span style={{ height: "84%" }} />
								<span style={{ height: "100%" }} />
							</div>
						</div>

						<div className="mini-card floating-card one">
							<label>Monthly Return</label>
							<strong>$12,480</strong>
						</div>

						<div className="mini-card floating-card two">
							<label>Risk Balance</label>
							<strong>Moderate</strong>
						</div>
					</div>
				</section>

				<MarketSnapshot />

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

				<section className="section-wrap alt-section">
					<div className="container">
						<div className="section-heading news-heading">
							<div>
								<span className="eyebrow">Latest news</span>
								<h2>Stay informed on market trends and investment insights.</h2>
							</div>
							<Link className="secondary-button" href="/news">
								View all articles
							</Link>
						</div>

						<div className="news-grid">
							{newsItems.map((item) => (
								<article key={item.title} className="news-card">
									<span className="news-category">{item.category}</span>
									<span className="news-date">{item.date}</span>
									<h3>{item.title}</h3>
									<p>{item.summary}</p>
									<Link
										href={`/news#${item.category.toLowerCase().replace(/\s+/g, "-")}`}
										className="news-link"
									>
										Read more →
									</Link>
								</article>
							))}
						</div>
					</div>
				</section>

				<footer className="footer">
					<div className="container footer-inner">
						<div className="brand-wrap">
							<div className="brand-mark">I</div>
							<div className="brand-name">Investment Instructor</div>
						</div>
						<p>Education-driven investing for smarter financial decisions.</p>
					</div>
				</footer>
			</div>
		</main>
	);
}
