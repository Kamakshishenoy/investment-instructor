"use client";

import { Suspense } from "react";
import AuthForm from "@/components/auth/AuthForm";

export default function RegisterPage() {
  return <Suspense fallback={<main className="page-shell"><p className="container">Loading registration…</p></main>}><AuthForm mode="register" /></Suspense>;
}
