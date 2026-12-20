"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";

interface InsuranceContextType {
  savedSchemeIds: string[];
  toggleSaveScheme: (schemeId: string) => void;
  isSchemeSaved: (schemeId: string) => boolean;
  recentlyViewedIds: string[];
  recordRecentlyViewed: (schemeId: string) => void;
  isNewsletterSubscribed: boolean;
  setNewsletterSubscribed: (status: boolean) => void;
}

const InsuranceContext = createContext<InsuranceContextType | undefined>(undefined);

export function InsuranceProvider({ children }: { children: ReactNode }) {
  const [savedSchemeIds, setSavedSchemeIds] = useState<string[]>([]);
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>([]);
  const [isNewsletterSubscribed, setNewsletterSubscribed] = useState<boolean>(false);

  // Load any previously saved state from localStorage on initial client mount
  useEffect(() => {
    try {
      const storedSaved = localStorage.getItem("ii_saved_schemes");
      if (storedSaved) {
        setSavedSchemeIds(JSON.parse(storedSaved));
      }
      const storedRecent = localStorage.getItem("ii_recent_schemes");
      if (storedRecent) {
        setRecentlyViewedIds(JSON.parse(storedRecent));
      }
      const storedSub = localStorage.getItem("ii_newsletter_sub");
      if (storedSub === "true") {
        setNewsletterSubscribed(true);
      }
    } catch {
      // Graceful fallback for SSR or restricted environments
    }
  }, []);

  const toggleSaveScheme = useCallback((schemeId: string) => {
    setSavedSchemeIds((prev) => {
      const updated = prev.includes(schemeId)
        ? prev.filter((id) => id !== schemeId)
        : [...prev, schemeId];
      try {
        localStorage.setItem("ii_saved_schemes", JSON.stringify(updated));
      } catch {
        // Fallback
      }
      return updated;
    });
  }, []);

  const isSchemeSaved = useCallback(
    (schemeId: string): boolean => {
      return savedSchemeIds.includes(schemeId);
    },
    [savedSchemeIds]
  );

  const recordRecentlyViewed = useCallback((schemeId: string) => {
    setRecentlyViewedIds((prev) => {
      const filtered = prev.filter((id) => id !== schemeId);
      const updated = [schemeId, ...filtered].slice(0, 5);
      try {
        localStorage.setItem("ii_recent_schemes", JSON.stringify(updated));
      } catch {
        // Fallback
      }
      return updated;
    });
  }, []);

  const handleSetNewsletterSubscribed = useCallback((status: boolean) => {
    setNewsletterSubscribed(status);
    try {
      localStorage.setItem("ii_newsletter_sub", status ? "true" : "false");
    } catch {
      // Fallback
    }
  }, []);

  return (
    <InsuranceContext.Provider
      value={{
        savedSchemeIds,
        toggleSaveScheme,
        isSchemeSaved,
        recentlyViewedIds,
        recordRecentlyViewed,
        isNewsletterSubscribed,
        setNewsletterSubscribed: handleSetNewsletterSubscribed,
      }}
    >
      {children}
    </InsuranceContext.Provider>
  );
}

export function useInsurance() {
  const context = useContext(InsuranceContext);
  if (!context) {
    throw new Error("useInsurance must be used within an InsuranceProvider");
  }
  return context;
}
