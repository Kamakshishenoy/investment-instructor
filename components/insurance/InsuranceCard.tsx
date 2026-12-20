"use client";

import React, { useState } from "react";
import Link from "next/link";
import { InsuranceScheme } from "@/data/insuranceData";
import { useInsurance } from "@/context/InsuranceContext";

interface InsuranceCardProps {
  scheme: InsuranceScheme;
}

export default function InsuranceCard({ scheme }: InsuranceCardProps) {
  const { isSchemeSaved, toggleSaveScheme } = useInsurance();
  const saved = isSchemeSaved(scheme.id);
  const [showWhatIsThis, setShowWhatIsThis] = useState(false);

  // Category badge colors
  const getCategoryBadgeClass = (category: string) => {
    switch (category) {
      case "Term Insurance":
        return "bg-sky-50 text-sky-700 border-sky-200";
      case "Health Insurance":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Life Insurance":
        return "bg-indigo-50 text-indigo-700 border-indigo-200";
      case "General Insurance":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "Accident Insurance":
        return "bg-rose-50 text-rose-700 border-rose-200";
      case "Retirement / Pension Insurance":
        return "bg-purple-50 text-purple-700 border-purple-200";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200";
    }
  };

  return (
    <div className="insurance-card-component">
      {/* Top Bar: Category & Save Bookmark Button */}
      <div className="card-header-row">
        <span className={`category-badge ${getCategoryBadgeClass(scheme.category)}`}>
          {scheme.category}
        </span>

        <button
          type="button"
          onClick={() => toggleSaveScheme(scheme.id)}
          aria-label={saved ? "Remove from saved schemes" : "Save scheme for comparison"}
          className={`save-btn ${saved ? "saved" : ""}`}
          title={saved ? "Saved" : "Save scheme"}
        >
          {saved ? "★ Saved" : "☆ Save"}
        </button>
      </div>

      {/* Provider Details & Title */}
      <div className="provider-info">
        <span className="provider-icon">{scheme.provider.logoIcon}</span>
        <div>
          <span className="provider-name">{scheme.provider.name}</span>
          <span className="csr-pill">CSR: {scheme.provider.claimSettlementRatio}</span>
        </div>
      </div>

      <h3 className="scheme-title">{scheme.name}</h3>
      <p className="scheme-short-desc">{scheme.shortDescription}</p>

      {/* Highlights / Important Features */}
      <div className="features-preview">
        <h4 className="features-title">Important Features:</h4>
        <ul className="features-list">
          {scheme.highlights.slice(0, 3).map((hl, idx) => (
            <li key={idx}>
              <span className="check-bullet">✓</span> {hl}
            </li>
          ))}
        </ul>
      </div>

      {/* Key Numbers / Metric Badges */}
      <div className="metrics-box">
        <div className="metric-item">
          <span className="metric-label">Estimated Premium</span>
          <span className="metric-value font-semibold text-blue-600">{scheme.keyFeatures.premium}</span>
        </div>
        <div className="metric-item">
          <span className="metric-label">Sum Assured</span>
          <span className="metric-value font-semibold">{scheme.keyFeatures.sumAssured}</span>
        </div>
        <div className="metric-item">
          <span className="metric-label">Coverage Duration</span>
          <span className="metric-value">{scheme.keyFeatures.duration}</span>
        </div>
      </div>

      {/* "What exactly is this scheme?" Toggle Drawer */}
      <div className="what-is-section">
        <button
          type="button"
          onClick={() => setShowWhatIsThis(!showWhatIsThis)}
          className="what-is-toggle"
          aria-expanded={showWhatIsThis}
        >
          <span>💡 What exactly is this scheme?</span>
          <span>{showWhatIsThis ? "▲ Less" : "▼ Explain"}</span>
        </button>

        {showWhatIsThis && (
          <div className="what-is-content">
            <p>{scheme.whatIsThisScheme}</p>
          </div>
        )}
      </div>

      {/* Bottom Action: View Details */}
      <div className="card-footer-action">
        <Link
          href={`/insurance/${scheme.id}`}
          className="view-details-btn"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
}
