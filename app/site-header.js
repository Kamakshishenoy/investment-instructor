import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="topbar">
      <nav className="nav container" aria-label="Main navigation">
        <Link className="brand-wrap" href="/" aria-label="Investment Instructor home">
          <span className="brand-mark">I</span>
          <span className="brand-name">Investment Instructor</span>
        </Link>

        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/investments">Investments</Link>
          <Link href="/insurance">Insurance</Link>
          <Link href="/news">Latest News</Link>
          <Link href="/newsletter">Newsletter</Link>
          <Link href="/calculator">Calculator</Link>
        </div>

        <Link className="primary-button small-button" href="/calculator">
          Calculate returns
        </Link>
      </nav>
    </header>
  );
}
