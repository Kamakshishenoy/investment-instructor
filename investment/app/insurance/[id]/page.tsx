import React from "react";
import Link from "next/link";
import SiteHeader from "../../site-header";
import InsuranceDetails from "@/components/insurance/InsuranceDetails";
import { insuranceSchemes } from "@/data/insuranceData";

export async function generateStaticParams() {
  return insuranceSchemes.map((scheme) => ({
    id: scheme.id,
  }));
}

export default async function InsuranceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  const schemeId = resolvedParams?.id;
  const scheme = insuranceSchemes.find((s) => s.id === schemeId);

  if (!scheme) {
    return (
      <main className="page-shell">
        <div className="site-surface">
          <SiteHeader />
          <div className="container" style={{ padding: "80px 0", textAlign: "center" }}>
            <div className="empty-schemes-card" style={{ maxWidth: "600px", margin: "0 auto" }}>
              <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🔍</div>
              <h1 style={{ fontSize: "1.75rem", fontWeight: 700, color: "#1E293B", marginBottom: "0.5rem" }}>
                Insurance Scheme Not Found
              </h1>
              <p style={{ color: "#64748B", marginBottom: "1.5rem" }}>
                The requested insurance policy ID &quot;{schemeId}&quot; does not exist in our educational database.
              </p>
              <Link href="/insurance" className="primary-button">
                ← Back to Insurance Schemes Directory
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <div className="site-surface">
        <SiteHeader />

        <div className="container" style={{ padding: "32px 0 60px" }}>
          <InsuranceDetails scheme={scheme} />
        </div>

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
