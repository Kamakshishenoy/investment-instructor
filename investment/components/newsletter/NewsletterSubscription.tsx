"use client";

import React, { useState } from "react";
import { useInsurance } from "@/context/InsuranceContext";

export default function NewsletterSubscription() {
  const { isNewsletterSubscribed, setNewsletterSubscribed } = useInsurance();
  const [email, setEmail] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [apiResponse, setApiResponse] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  const validateEmailFormat = (val: string): boolean => {
    const trimmed = val.trim();
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(trimmed);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);
    setApiResponse(null);

    const trimmed = email.trim();
    if (!trimmed) {
      setValidationError("Please enter your email address to subscribe.");
      return;
    }

    if (!validateEmailFormat(trimmed)) {
      setValidationError("Please enter a valid email address (e.g., student@domain.com).");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: trimmed }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.success) {
        setApiResponse({
          success: true,
          message: data.message || "Thank you for subscribing! Check your inbox for our latest financial insights.",
        });
        setEmail("");
        setNewsletterSubscribed(true);
      } else {
        setApiResponse({
          success: false,
          message: data.error || `Subscription failed (Status ${response.status}). Please try again.`,
        });
      }
    } catch {
      setApiResponse({
        success: false,
        message: "Network error occurred while contacting the server. Please check your connection and try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="newsletter-subscription-box" aria-labelledby="subscription-heading">
      <div className="sub-inner">
        <div className="sub-content">
          <span className="sub-pill">📬 Weekly Financial Dispatch</span>
          <h2 id="subscription-heading" className="sub-heading">
            Stay Ahead with Free Investment & Insurance Insights
          </h2>
          <p className="sub-description">
            Join over 25,000+ students and beginner investors receiving our weekly financial breakdown.
            Curated market education, insurance checklists, and mutual fund guides delivered directly to your inbox.
          </p>
        </div>

        <div className="sub-form-wrap">
          {apiResponse?.success || isNewsletterSubscribed ? (
            <div className="sub-success-card" role="status">
              <span className="success-icon">🎉</span>
              <div>
                <strong className="success-title">You are subscribed!</strong>
                <p className="success-body">
                  {apiResponse?.message ||
                    "You are already part of our financial literacy community. We send issues every Tuesday."}
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="sub-form" noValidate>
              <div className="input-group">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email Address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (validationError) setValidationError(null);
                  }}
                  placeholder="Enter your email address..."
                  className={`sub-input ${validationError ? "input-error" : ""}`}
                  disabled={isLoading}
                  autoComplete="email"
                />

                <button
                  type="submit"
                  disabled={isLoading}
                  className="sub-submit-btn"
                >
                  {isLoading ? (
                    <span className="sub-loading-inline">
                      <span className="spinner-dot" /> Subscribing...
                    </span>
                  ) : (
                    "Subscribe Free"
                  )}
                </button>
              </div>

              {/* Local Validation Error Message */}
              {validationError && (
                <div className="sub-message error" role="alert">
                  <span className="alert-icon">⚠️</span> {validationError}
                </div>
              )}

              {/* API Server Error Message */}
              {apiResponse && !apiResponse.success && (
                <div className="sub-message error" role="alert">
                  <span className="alert-icon">⚠️</span> {apiResponse.message}
                </div>
              )}

              <p className="sub-disclaimer">
                🔒 Zero spam. We respect your privacy. Unsubscribe anytime with a single click.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
