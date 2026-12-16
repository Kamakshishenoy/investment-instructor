"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";

export default function SiteHeader() {
  const { user, loading, logout } = useAuth();
  const [logoutError, setLogoutError] = useState("");

  const handleLogout = async () => {
    setLogoutError("");
    try {
      await logout();
    } catch (error) {
      setLogoutError(error instanceof Error ? error.message : "Could not sign out.");
    }
  };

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

        <div className="nav-actions">
          {!loading && user ? (
            <>
              <Link className="nav-account-link" href="/portfolio">My portfolio</Link>
              <button className="secondary-button nav-logout" type="button" onClick={handleLogout}>Log out</button>
            </>
          ) : !loading ? (
            <Link className="primary-button small-button" href="/auth/login">Sign in</Link>
          ) : null}
          <Link className="secondary-button nav-calculate" href="/calculator">Calculate returns</Link>
        </div>
      </nav>
      {logoutError && <p className="nav-error" role="alert">{logoutError}</p>}
    </header>
  );
}
