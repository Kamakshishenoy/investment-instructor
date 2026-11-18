"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { InsuranceScheme } from "@/data/insuranceData";
import { useInsurance } from "@/context/InsuranceContext";

interface InsuranceDetailsProps {
  scheme: InsuranceScheme;
}

export default function InsuranceDetails({ scheme }: InsuranceDetailsProps) {
  const { isSchemeSaved, toggleSaveScheme, recordRecentlyViewed } = useInsurance();
  const saved = isSchemeSaved(scheme.id);
  const [activeTab, setActiveTab] = useState<"coverage" | "eligibility" | "services" | "reviews">("coverage");

  useEffect(() => {
    recordRecentlyViewed(scheme.id);
  }, [scheme.id, recordRecentlyViewed]);

  return (
    <div className="insurance-details-container">
      {/* Top Breadcrumb & Action Navigation */}
      <div className="details-top-nav">
        <Link href="/insurance" className="back-link">
          ← Back to Insurance Schemes
        </Link>

        <div className="top-action-buttons">
          <button
            type="button"
            onClick={() => toggleSaveScheme(scheme.id)}
            className={`save-action-btn ${saved ? "saved" : ""}`}
            aria-label={saved ? "Remove from saved schemes" : "Bookmark this scheme"}
          >
            {saved ? "★ Bookmarked Scheme" : "☆ Bookmark Scheme"}
          </button>
        </div>
      </div>

      {/* Hero Scheme Summary Header */}
      <div className="scheme-hero-card">
        <div className="hero-header-top">
          <div className="provider-pill">
            <span className="provider-symbol">{scheme.provider.logoIcon}</span>
            <div>
              <span className="provider-text-name">{scheme.provider.name}</span>
              <span className="provider-sub">{scheme.provider.type} • Est. {scheme.provider.establishedYear}</span>
            </div>
          </div>

          <div className="rating-csr-badge">
            <div className="csr-metric">
              <span className="csr-label">Claim Settlement</span>
              <strong className="csr-value">{scheme.provider.claimSettlementRatio}</strong>
            </div>
            <div className="rating-metric">
              <span className="star-icon">★</span>
              <strong className="rating-val">{scheme.rating}</strong>
              <span className="rating-count">({scheme.reviews.length} reviews)</span>
            </div>
          </div>
        </div>

        <h1 className="details-scheme-name">{scheme.name}</h1>
        <p className="details-scheme-desc">{scheme.fullDescription}</p>

        {/* Educational Breakdown Callout */}
        <div className="educational-breakdown-box">
          <div className="edu-icon">🎓</div>
          <div>
            <h3 className="edu-title">What exactly is this scheme? (Student & Beginner Guide)</h3>
            <p className="edu-explanation">{scheme.whatIsThisScheme}</p>
          </div>
        </div>
      </div>

      {/* Core Insurance Features Grid */}
      <div className="features-highlight-grid">
        <div className="feature-metric-card">
          <span className="f-icon">💰</span>
          <label>Estimated Premium</label>
          <strong>{scheme.keyFeatures.premium}</strong>
          <small>{scheme.keyFeatures.premiumFrequency}</small>
        </div>

        <div className="feature-metric-card highlight">
          <span className="f-icon">🛡️</span>
          <label>Sum Assured (Life / Health Cover)</label>
          <strong>{scheme.keyFeatures.sumAssured}</strong>
          <small>Guaranteed protection</small>
        </div>

        <div className="feature-metric-card">
          <span className="f-icon">⏳</span>
          <label>Waiting Period</label>
          <strong>{scheme.keyFeatures.waitingPeriod}</strong>
        </div>

        <div className="feature-metric-card">
          <span className="f-icon">📅</span>
          <label>Policy Duration & Term</label>
          <strong>{scheme.keyFeatures.duration}</strong>
          <small>{scheme.keyFeatures.policyTermOptions}</small>
        </div>
      </div>

      {/* Interactive Tabs Section */}
      <div className="details-tab-nav">
        <button
          className={`tab-btn ${activeTab === "coverage" ? "active" : ""}`}
          onClick={() => setActiveTab("coverage")}
        >
          Coverage & Benefits
        </button>
        <button
          className={`tab-btn ${activeTab === "eligibility" ? "active" : ""}`}
          onClick={() => setActiveTab("eligibility")}
        >
          Eligibility & Terms
        </button>
        <button
          className={`tab-btn ${activeTab === "services" ? "active" : ""}`}
          onClick={() => setActiveTab("services")}
        >
          Services & Claim Support
        </button>
        <button
          className={`tab-btn ${activeTab === "reviews" ? "active" : ""}`}
          onClick={() => setActiveTab("reviews")}
        >
          Reviews & Ratings ({scheme.reviews.length})
        </button>
      </div>

      <div className="tab-panel-container">
        {/* Coverage & Benefits Tab */}
        {activeTab === "coverage" && (
          <div className="tab-pane">
            <div className="benefits-exclusions-split">
              <div className="pane-section benefits-pane">
                <h3 className="section-title text-green-700">
                  <span className="status-dot green"></span> Coverage & Key Benefits
                </h3>
                <ul className="benefit-list">
                  {scheme.coverageBenefits.map((b, i) => (
                    <li key={i}>
                      <span className="benefit-icon">✓</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pane-section exclusions-pane">
                <h3 className="section-title text-red-700">
                  <span className="status-dot red"></span> Standard Exclusions & Limitations
                </h3>
                <ul className="exclusion-list">
                  {scheme.exclusions.map((e, i) => (
                    <li key={i}>
                      <span className="exclusion-icon">✕</span>
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Eligibility & Conditions Tab */}
        {activeTab === "eligibility" && (
          <div className="tab-pane">
            <div className="eligibility-table-card">
              <h3 className="section-title">Eligibility Criteria</h3>
              <div className="eligibility-grid">
                <div className="elig-item">
                  <span className="elig-label">Age Range</span>
                  <span className="elig-val">{scheme.eligibility.minAge} to {scheme.eligibility.maxAge} Years</span>
                </div>
                <div className="elig-item">
                  <span className="elig-label">Citizenship</span>
                  <span className="elig-val">{scheme.eligibility.citizenship}</span>
                </div>
                <div className="elig-item">
                  <span className="elig-label">Income Proof</span>
                  <span className="elig-val">{scheme.eligibility.incomeRequirement}</span>
                </div>
                <div className="elig-item">
                  <span className="elig-label">Medical Checkup</span>
                  <span className="elig-val">{scheme.eligibility.medicalCheckup}</span>
                </div>
              </div>

              <h3 className="section-title mt-6">Mandatory Policy Conditions</h3>
              <ul className="conditions-list">
                {scheme.conditions.map((cond, idx) => (
                  <li key={idx}>
                    <span className="bullet-num">{idx + 1}.</span>
                    <span>{cond}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Services & Claim Support Tab */}
        {activeTab === "services" && (
          <div className="tab-pane">
            <div className="services-card">
              <h3 className="section-title">Insurer Service Standards & Claim Infrastructure</h3>
              <div className="services-grid">
                {scheme.services.cashlessNetworkHospitals && (
                  <div className="service-box">
                    <span className="s-icon">🏥</span>
                    <label>Cashless Network Hospitals</label>
                    <p>{scheme.services.cashlessNetworkHospitals}</p>
                  </div>
                )}
                <div className="service-box">
                  <span className="s-icon">💻</span>
                  <label>Digital Claims Portal</label>
                  <p>{scheme.services.digitalClaimsPortal}</p>
                </div>
                <div className="service-box">
                  <span className="s-icon">⚡</span>
                  <label>Average Claim Turnaround</label>
                  <p>{scheme.services.averageClaimTurnaround}</p>
                </div>
                <div className="service-box">
                  <span className="s-icon">📞</span>
                  <label>Customer Support Desk</label>
                  <p>{scheme.services.customerCare}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Reviews Tab */}
        {activeTab === "reviews" && (
          <div className="tab-pane">
            <div className="reviews-section">
              <div className="reviews-header-summary">
                <div>
                  <h3 className="section-title">Verified Public Policyholder Reviews</h3>
                  <p className="section-sub">Real feedback from insured individuals and families.</p>
                </div>
                <div className="overall-score">
                  <span className="score-big">{scheme.rating}</span>
                  <span className="score-stars">★★★★★</span>
                  <span className="score-count">{scheme.reviews.length} Verified Submissions</span>
                </div>
              </div>

              <div className="reviews-list">
                {scheme.reviews.map((rev) => (
                  <div key={rev.id} className="review-card">
                    <div className="rev-head">
                      <div>
                        <strong className="rev-user">{rev.userName}</strong>
                        {rev.userRole && <span className="rev-role"> • {rev.userRole}</span>}
                      </div>
                      <span className="rev-date">{rev.date}</span>
                    </div>
                    <div className="rev-rating">
                      {"★".repeat(rev.rating)}{"☆".repeat(5 - rev.rating)}
                    </div>
                    <p className="rev-comment">{rev.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* More Details Section: Claim Process Walkthrough & Document Checklist */}
      <div className="more-details-section">
        <h2 className="more-details-title">Claim Settlement Process & Checklist</h2>
        <p className="more-details-sub">
          A step-by-step educational roadmap for how policyholders or nominees file a claim.
        </p>

        <div className="claims-roadmap">
          <div className="roadmap-step">
            <div className="step-badge">1</div>
            <h4>Intimation</h4>
            <p>Notify the insurer online or via 24x7 helpline within 24–48 hours of hospitalization or incident.</p>
          </div>
          <div className="roadmap-step">
            <div className="step-badge">2</div>
            <h4>Document Submission</h4>
            <p>Submit claim form, medical bills, discharge receipts, diagnostic reports, and KYC documents.</p>
          </div>
          <div className="roadmap-step">
            <div className="step-badge">3</div>
            <h4>Verification & TPA</h4>
            <p>Insurer surveyor or Third Party Administrator (TPA) verifies documents and hospital records.</p>
          </div>
          <div className="roadmap-step">
            <div className="step-badge">4</div>
            <h4>Settlement</h4>
            <p>Approved settlement funds are credited directly to hospital (cashless) or policyholder bank account.</p>
          </div>
        </div>

        <div className="documents-checklist-card">
          <h3 className="doc-heading">Standard Required Documents:</h3>
          <div className="doc-tags">
            <span className="doc-pill">📄 Original Policy Document</span>
            <span className="doc-pill">🆔 Photo Identity Proof (Aadhaar / Passport)</span>
            <span className="doc-pill">🏠 Proof of Address</span>
            <span className="doc-pill">🏦 Cancelled Bank Cheque for NEFT</span>
            <span className="doc-pill">📋 Hospital Discharge Summary</span>
            <span className="doc-pill">🧾 Original Itemized Medical Bills & Receipts</span>
          </div>
        </div>
      </div>

      {/* Illustrative Sample Disclaimer */}
      <div className="disclaimer-banner" role="note">
        <strong>⚠️ Academic Education Disclaimer:</strong> All policy terms, premium rates, and sum assured figures
        displayed on this page are realistic illustrative sample data compiled for academic demonstration and financial
        literacy purposes. They do not constitute formal insurance underwriting or certified policy quotes.
      </div>

      {/* Bottom Navigation */}
      <div className="bottom-nav-row">
        <Link href="/insurance" className="secondary-button">
          ← Return to All Insurance Schemes
        </Link>
        <Link href="/calculator" className="primary-button">
          Compare Returns with Calculator →
        </Link>
      </div>
    </div>
  );
}
