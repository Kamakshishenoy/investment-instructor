"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useAuth } from "@/context/AuthContext";
import SiteHeader from "@/app/site-header";

interface AuthFormProps {
  mode: "login" | "register";
}

export default function AuthForm({ mode }: AuthFormProps) {
  const { login, register, loginWithGoogle, error: authError } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedNext = searchParams.get("next");
  const nextPath =
    requestedNext?.startsWith("/") && !requestedNext.startsWith("//")
      ? requestedNext
      : "/portfolio";

  const completeSignIn = () => {
    setMessage(mode === "register" ? "Account created successfully." : "Signed in successfully.");
    window.setTimeout(() => router.replace(nextPath), 500);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      if (mode === "register") await register(email.trim(), password);
      else await login(email.trim(), password);
      completeSignIn();
    } catch {
      // The auth context exposes the actionable Firebase error to this form.
    } finally {
      setBusy(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setBusy(true);
    setMessage("");
    try {
      await loginWithGoogle();
      completeSignIn();
    } catch {
      // The auth context exposes the actionable Firebase error to this form.
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="page-shell">
      <div className="site-surface">
        <SiteHeader />
        <section className="section-wrap">
          <div className="container auth-container">
            <span className="eyebrow">Investment Instructor account</span>
            <h1>{mode === "login" ? "Welcome back" : "Create your account"}</h1>
            <p className="page-intro">
              {mode === "login"
                ? "Sign in to manage your private investment portfolio."
                : "Create an account to save and manage your investment records."}
            </p>

            <form className="auth-card" onSubmit={handleSubmit}>
              <label className="calculator-field">
                <span>Email address</span>
                <input
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </label>
              <label className="calculator-field">
                <span>Password</span>
                <input
                  type="password"
                  autoComplete={mode === "login" ? "current-password" : "new-password"}
                  minLength={6}
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
              </label>
              {(authError || message) && (
                <p
                  className={authError ? "auth-message error" : "auth-message success"}
                  role={authError ? "alert" : "status"}
                >
                  {authError || message}
                </p>
              )}
              <button className="primary-button auth-submit" disabled={busy} type="submit">
                {busy
                  ? "Please wait…"
                  : mode === "login"
                    ? "Sign in with email"
                    : "Create account"}
              </button>
              <div className="auth-divider"><span>or</span></div>
              <button
                className="secondary-button auth-submit"
                disabled={busy}
                onClick={handleGoogleSignIn}
                type="button"
              >
                Continue with Google
              </button>
              <p className="auth-switch">
                {mode === "login" ? "New here?" : "Already have an account?"}{" "}
                <Link
                  href={mode === "login" ? "/auth/register" : "/auth/login"}
                  className="text-button"
                >
                  {mode === "login" ? "Create an account" : "Sign in"}
                </Link>
              </p>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}
