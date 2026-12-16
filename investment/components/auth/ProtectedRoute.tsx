"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.replace("/auth/login?next=/portfolio");
  }, [loading, user, router]);

  if (loading || !user) {
    return (
      <main className="page-shell">
        <div className="site-surface">
          <div className="container auth-loading" role="status">
            {loading ? "Checking your session…" : "Redirecting to sign in…"}
          </div>
        </div>
      </main>
    );
  }

  return children;
}
