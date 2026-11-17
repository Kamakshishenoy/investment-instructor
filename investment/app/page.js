import Image from "next/image";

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
		<main className="wireframe-page">
			<div className="wireframe-canvas">
				<header className="wireframe-header">
					<div className="logo-chip">LOGO</div>
					<button className="contact-btn">CONTACT US</button>
				</header>

				<section className="hero-stage">
					<div className="illustration">
						<div className="growth-line" aria-hidden="true" />

						<div className="coin-stack stack-1" aria-hidden="true">
							<span />
							<span />
							<span />
						</div>
						<div className="coin-stack stack-2" aria-hidden="true">
							<span />
							<span />
							<span />
						</div>
						<div className="coin-stack stack-3" aria-hidden="true">
							<span />
							<span />
							<span />
						</div>
						<div className="coin-stack stack-4" aria-hidden="true">
							<span />
							<span />
							<span />
						</div>

						<div className="plant" aria-hidden="true">
							<span className="leaf leaf-1" />
							<span className="leaf leaf-2" />
							<span className="leaf leaf-3" />
							<span className="stem" />
						</div>

						<div className="person" aria-hidden="true">
							<span className="head" />
							<span className="body" />
							<span className="arm arm-left" />
							<span className="arm arm-right" />
							<span className="laptop" />
						</div>
					</div>
				</section>

				<nav className="nav-pills" aria-label="Main navigation">
					<span>For Beginners</span>
					<span>Various Investments</span>
					<span>Insurance</span>
					<span>Latest News</span>
				</nav>

				<div className="content-split">
					<div className="content-panel left-panel" />
					<div className="content-panel right-panel" />
				</div>
			</div>
		</main>
	);
}
