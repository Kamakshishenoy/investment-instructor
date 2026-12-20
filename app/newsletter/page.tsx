"use client";

import React, { useState, useMemo } from "react";
import SiteHeader from "../site-header";
import NewsletterCard from "@/components/newsletter/NewsletterCard";
import NewsletterSubscription from "@/components/newsletter/NewsletterSubscription";
import SectionHeader from "@/components/shared/SectionHeader";
import {
  newsletterArticles,
  newsletterCategories,
  NewsletterArticle,
  NewsletterCategory,
} from "@/data/newsletterData";

export default function NewsletterPage() {
  const [selectedCategory, setSelectedCategory] = useState<"All Categories" | NewsletterCategory>("All Categories");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeArticle, setActiveArticle] = useState<NewsletterArticle | null>(null);

  // Filter articles
  const filteredArticles = useMemo(() => {
    return newsletterArticles.filter((article) => {
      const matchesCategory =
        selectedCategory === "All Categories" || article.category === selectedCategory;

      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        article.title.toLowerCase().includes(query) ||
        article.shortDescription.toLowerCase().includes(query) ||
        article.author.name.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query) ||
        article.tags.some((t) => t.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <main className="page-shell">
      <div className="site-surface">
        <SiteHeader />

        {/* Newsletter Hero Section */}
        <section className="section-wrap newsletter-hero-wrap">
          <div className="container">
            <div className="newsletter-hero-inner">
              <span className="eyebrow">Financial Education & Insights</span>
              <h1 className="hero-main-heading">
                Latest News &amp; Investment Insights
              </h1>
              <p className="hero-lead-text">
                Explore deeply researched articles, practical wealth-building principles, insurance guides,
                and market education written to help everyday investors make informed, intelligent financial decisions.
              </p>

              {/* Category Quick Tags */}
              <div className="category-quick-pills">
                {newsletterCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`quick-pill ${selectedCategory === cat ? "active" : ""}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter Subscription Component */}
        <section className="section-wrap sub-wrap-section">
          <div className="container">
            <NewsletterSubscription />
          </div>
        </section>

        {/* Articles Explorer Section */}
        <section className="section-wrap" id="articles-explorer">
          <div className="container">
            <SectionHeader
              eyebrow="Curated Knowledge"
              title="Browse Financial Newsletters & Guides"
              description="Filter across Investment Basics, Insurance Awareness, Mutual Funds, Gold, Savings, and Market Education."
            />

            {/* Filter & Search Bar */}
            <div className="newsletter-filter-bar">
              <div className="newsletter-tabs-row" role="tablist" aria-label="Article categories">
                <button
                  role="tab"
                  aria-selected={selectedCategory === "All Categories"}
                  onClick={() => setSelectedCategory("All Categories")}
                  className={`n-tab-btn ${selectedCategory === "All Categories" ? "active" : ""}`}
                >
                  All Categories ({newsletterArticles.length})
                </button>
                {newsletterCategories.map((cat) => {
                  const count = newsletterArticles.filter((a) => a.category === cat).length;
                  return (
                    <button
                      key={cat}
                      role="tab"
                      aria-selected={selectedCategory === cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`n-tab-btn ${selectedCategory === cat ? "active" : ""}`}
                    >
                      {cat} ({count})
                    </button>
                  );
                })}
              </div>

              <div className="n-search-box">
                <span className="search-icon">🔍</span>
                <input
                  type="search"
                  placeholder="Search articles by keyword, topic, or tag..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                  aria-label="Search articles"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="clear-search-btn"
                    aria-label="Clear article search"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>

            {/* Articles Grid */}
            {filteredArticles.length > 0 ? (
              <div className="newsletter-articles-grid">
                {filteredArticles.map((article) => (
                  <NewsletterCard
                    key={article.id}
                    article={article}
                    onReadMore={(art) => setActiveArticle(art)}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-schemes-card">
                <div className="empty-icon">📰</div>
                <h3>No articles found matching &quot;{searchQuery}&quot;</h3>
                <p>Try searching for different terms or reset the category filter to view all topics.</p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All Categories");
                    setSearchQuery("");
                  }}
                  className="secondary-button"
                >
                  View All Articles
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Modal / Detailed Article Reader View */}
        {activeArticle && (
          <div
            className="article-reader-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reader-article-title"
          >
            <div className="article-reader-modal">
              <div className="reader-modal-header">
                <div className="reader-top-meta">
                  <span className="newsletter-badge">{activeArticle.category}</span>
                  <span className="reader-date-read">
                    {activeArticle.date} • {activeArticle.readTime}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="reader-close-btn"
                  aria-label="Close article reader"
                >
                  ✕ Close
                </button>
              </div>

              <h2 id="reader-article-title" className="reader-modal-title">
                {activeArticle.title}
              </h2>

              <div className="reader-author-bar">
                <span className="reader-avatar">{activeArticle.author.avatar}</span>
                <div>
                  <strong>{activeArticle.author.name}</strong>
                  <span className="reader-role"> • {activeArticle.author.role}</span>
                </div>
              </div>

              {/* Key Takeaways Box */}
              <div className="reader-takeaways-box">
                <h4>🎯 Key Takeaways for Investors:</h4>
                <ul>
                  {activeArticle.keyTakeaways.map((takeaway, i) => (
                    <li key={i}>{takeaway}</li>
                  ))}
                </ul>
              </div>

              {/* Full Article Content */}
              <div className="reader-article-body">
                {activeArticle.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Tags */}
              <div className="reader-tags-row">
                <span className="tags-label">Tags:</span>
                {activeArticle.tags.map((t) => (
                  <span key={t} className="article-tag-pill">
                    #{t}
                  </span>
                ))}
              </div>

              <div className="reader-modal-footer">
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="secondary-button"
                >
                  Close Article
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveArticle(null);
                    const subSection = document.getElementById("subscription-heading");
                    if (subSection) {
                      subSection.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="primary-button"
                >
                  Subscribe for More Insights →
                </button>
              </div>
            </div>
          </div>
        )}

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
