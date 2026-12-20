import React from "react";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  align = "left",
  className = "",
}: SectionHeaderProps) {
  return (
    <div
      className={`section-header-wrap ${
        align === "center" ? "text-center mx-auto" : ""
      } ${className}`}
      style={{
        display: "flex",
        flexDirection: action ? "row" : "column",
        justifyContent: "space-between",
        alignItems: action ? "flex-end" : "flex-start",
        gap: "1.25rem",
        marginBottom: "2rem",
        flexWrap: "wrap",
      }}
    >
      <div style={{ maxWidth: action ? "720px" : "800px" }}>
        {eyebrow && (
          <span
            className="eyebrow"
            style={{
              display: "inline-block",
              color: "#2196D2",
              fontSize: "0.82rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              marginBottom: "0.5rem",
            }}
          >
            {eyebrow}
          </span>
        )}
        <h2
          style={{
            fontSize: "1.75rem",
            fontWeight: 700,
            color: "#1E293B",
            lineHeight: 1.25,
            margin: "0 0 0.5rem 0",
          }}
        >
          {title}
        </h2>
        {description && (
          <p
            style={{
              color: "#64748B",
              fontSize: "1rem",
              lineHeight: 1.6,
              margin: 0,
            }}
          >
            {description}
          </p>
        )}
      </div>

      {action && <div className="section-header-action">{action}</div>}
    </div>
  );
}
