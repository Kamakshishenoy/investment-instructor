"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import SiteHeader from "../site-header";
import InsuranceCard from "@/components/insurance/InsuranceCard";
import SectionHeader from "@/components/shared/SectionHeader";
import {
  insuranceSchemes,
  partnerOrganisations,
  InsuranceCategory,
} from "@/data/insuranceData";
import { useInsurance } from "@/context/InsuranceContext";

const categories: ("All Schemes" | InsuranceCategory)[] = [
  "All Schemes",
  "Life Insurance",
  "Health Insurance",
  "Term Insurance",
  "General Insurance",
  "Accident Insurance",
  "Retirement / Pension Insurance",
];

export default function InsurancePage() {
  const { savedSchemeIds } = useInsurance();
  const [selectedCategory, setSelectedCategory] = useState<"All Schemes" | InsuranceCategory>("All Schemes");
  const [searchQuery, setSearchQuery] = useState("");
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  // Filter schemes based on category, search, and bookmark state
  const filteredSchemes = useMemo(() => {
    return insuranceSchemes.filter((scheme) => {
      // Category match
      const matchesCategory =
        selectedCategory === "All Schemes" || scheme.category === selectedCategory;

      // Search match
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        scheme.name.toLowerCase().includes(query) ||
        scheme.provider.name.toLowerCase().includes(query) ||
        scheme.shortDescription.toLowerCase().includes(query) ||
        scheme.category.toLowerCase().includes(query);

      // Saved only match
      const matchesSaved = !showSavedOnly || savedSchemeIds.includes(scheme.id);

      return matchesCategory && matchesSearch && matchesSaved;
    });
  }, [selectedCategory, searchQuery, showSavedOnly, savedSchemeIds]);

  return (
    <main className="page-shell">
      <div className="site-surface">
        <SiteHeader />

        {/* Hero Section */}
        <section className="section-wrap hero-insurance-wrap">
          <div className="container">
            <div className="insurance-hero-inner">
              <span className="eyebrow">Various Investments / Insurance</span>
              <h1 className="hero-main-heading">
                Protect Your Future: Comprehensive Insurance Knowledge & Schemes
              </h1>
              <p className="hero-lead-text">
                Insurance is the fundamental bedrock of every sound financial plan. Before risking capital in equities
                or volatile markets, securing your health, life, and assets against unforeseen shocks ensures your family’s
                long-term financial security remains uninterrupted.
              </p>

              {/* Quick Summary Feature Pill Row */}
              <div className="insurance-highlights-row">
                <div className="summary-pill">
                  <span className="pill-icon">🛡️</span>
                  <span>Pure Risk Protection</span>
                </div>
                <div className="summary-pill">
                  <span className="pill-icon">🏥</span>
                  <span>Cashless Hospitalization</span>
                </div>
                <div className="summary-pill">
                  <span className="pill-icon">💰</span>
                  <span>Tax Savings under 80C & 80D</span>
                </div>
                <div className="summary-pill">
                  <span className="pill-icon">🎯</span>
                  <span>Retirement Guaranteed Income</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Banks & Partner Organisations Section */}
        <section className="section-wrap alt-section">
          <div className="container">
            <SectionHeader
              eyebrow="Trusted Providers"
              title="Banks and Insurance Organisations"
              description="Explore premier state-backed corporations and reputed private insurers offering high claim settlement ratios and transparent claim records."
            />

            <div className="organisations-grid">
              {partnerOrganisations.map((org) => (
                <div key={org.name} className="org-card">
                  <div className="org-card-top">
                    <span className="org-icon">{org.icon}</span>
                    <span className="org-csr">CSR: {org.claimSettlementRatio}</span>
                  </div>
                  <h3 className="org-name">{org.name}</h3>
                  <span className="org-category">{org.category}</span>
                  <p className="org-desc">{org.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Insurance Schemes Explorer Section */}
        <section className="section-wrap" id="schemes-explorer">
          <div className="container">
            <SectionHeader
              eyebrow="Explore Policy Options"
              title="Various Insurance Schemes"
              description="Compare verified schemes across Life, Health, Term, General, Accident, and Retirement insurance. Click any card to inspect policy details."
            />

            {/* Filter Bar: Category Tabs, Search Bar, and Saved Bookmark Filter */}
            <div className="insurance-filter-toolbar">
              <div className="category-tabs-scroll" role="tablist" aria-label="Insurance scheme categories">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    role="tab"
                    aria-selected={selectedCategory === cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`cat-filter-btn ${selectedCategory === cat ? "active" : ""}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="search-and-saved-row">
                <div className="search-input-box">
                  <span className="search-icon">🔍</span>
                  <input
                    type="search"
                    placeholder="Search schemes or providers (e.g. HDFC, Star, Health)..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="search-input"
                    aria-label="Search schemes"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="clear-search-btn"
                      aria-label="Clear search query"
                    >
                      ✕
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setShowSavedOnly(!showSavedOnly)}
                  className={`saved-toggle-btn ${showSavedOnly ? "active" : ""}`}
                  aria-pressed={showSavedOnly}
                >
                  <span>★ Bookmarked Schemes</span>
                  <span className="saved-counter-pill">{savedSchemeIds.length}</span>
                </button>
              </div>
            </div>

            {/* Schemes Results Grid */}
            {filteredSchemes.length > 0 ? (
              <div className="insurance-schemes-grid">
                {filteredSchemes.map((scheme) => (
                  <InsuranceCard key={scheme.id} scheme={scheme} />
                ))}
              </div>
            ) : (
              <div className="empty-schemes-card">
                <div className="empty-icon">📂</div>
                <h3>No insurance schemes match your current criteria</h3>
                <p>
                  {showSavedOnly
                    ? "You haven't bookmarked any schemes yet. Click the '☆ Save' button on any scheme card to save it for quick comparison."
                    : "Try clearing your search query or selecting 'All Schemes' to browse our full repository."}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All Schemes");
                    setSearchQuery("");
                    setShowSavedOnly(false);
                  }}
                  className="secondary-button"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Educational FAQ / Guidance Banner */}
        <section className="section-wrap alt-section">
          <div className="container">
            <div className="guidance-banner">
              <div className="guidance-copy">
                <span className="eyebrow">Financial Wisdom</span>
                <h2>How Much Insurance Cover Do You Really Need?</h2>
                <p>
                  A standard financial planning rule of thumb for term life insurance is <strong>10x to 15x your annual gross income</strong> plus any outstanding liabilities like home loans. For health insurance, a family floater of at least <strong>₹10–15 Lakhs</strong> with a super top-up is recommended to hedge against medical inflation.
                </p>
              </div>
              <div className="guidance-actions">
                <Link href="/newsletter" className="primary-button">
                  Read Financial Newsletters →
                </Link>
                <Link href="/calculator" className="secondary-button">
                  Test In Returns Calculator
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="footer">
          <div className="container footer-inner">
            <div className="brand-wrap">
              <div className="brand-mark">I</div>
              <div className="brand-name">Investment Instructor</div>
            </div>
            <p>Education-driven investing and risk management for smarter financial decisions.</p>
          </div>
        </footer>
      </div>
    </main>
  );
}
