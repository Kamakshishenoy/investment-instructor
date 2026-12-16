"use client";

import type { ReactNode } from "react";
import { AuthProvider } from "@/context/AuthContext";
import { InsuranceProvider } from "@/context/InsuranceContext";
import ChatbotWidget from "@/components/chat/ChatbotWidget";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <InsuranceProvider>
        {children}
        <ChatbotWidget />
      </InsuranceProvider>
    </AuthProvider>
  );
}
