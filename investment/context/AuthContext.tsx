"use client";

import {
  browserLocalPersistence,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  GoogleAuthProvider,
  type User,
} from "firebase/auth";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getFirebaseAuth } from "@/lib/firebase";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  error: string | null;
  register: (email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;

    const initializeAuth = async () => {
      try {
        const auth = getFirebaseAuth();
        await setPersistence(auth, browserLocalPersistence);
        if (!active) return;
        unsubscribe = onAuthStateChanged(
          auth,
          (nextUser) => {
            setUser(nextUser);
            setLoading(false);
            setError(null);
          },
          (authError) => {
            setError(authError.message);
            setLoading(false);
          },
        );
      } catch (authError) {
        if (!active) return;
        setError(
          authError instanceof Error
            ? authError.message
            : "Firebase Authentication could not be initialized.",
        );
        setLoading(false);
      }
    };

    void initializeAuth();
    return () => {
      active = false;
      unsubscribe?.();
    };
  }, []);

  const runAuthAction = useCallback(
    async (action: () => Promise<unknown>) => {
      setError(null);
      try {
        await action();
      } catch (authError) {
        const code =
          typeof authError === "object" &&
          authError !== null &&
          "code" in authError &&
          typeof authError.code === "string"
            ? authError.code
            : "";
        const messages: Record<string, string> = {
          "auth/email-already-in-use": "An account already exists for this email.",
          "auth/invalid-email": "Enter a valid email address.",
          "auth/invalid-credential": "The email or password is incorrect.",
          "auth/user-disabled": "This account has been disabled.",
          "auth/weak-password": "Choose a password with at least 6 characters.",
          "auth/popup-closed-by-user": "Google sign-in was cancelled.",
          "auth/popup-blocked": "Your browser blocked the Google sign-in window.",
          "auth/network-request-failed": "Network error. Check your connection and try again.",
        };
        const message =
          messages[code] ??
          (authError instanceof Error
            ? authError.message
            : "Authentication failed. Please try again.");
        setError(message);
        throw new Error(message);
      }
    },
    [],
  );

  const register = useCallback(
    (email: string, password: string) =>
      runAuthAction(() =>
        createUserWithEmailAndPassword(getFirebaseAuth(), email, password),
      ),
    [runAuthAction],
  );
  const login = useCallback(
    (email: string, password: string) =>
      runAuthAction(() =>
        signInWithEmailAndPassword(getFirebaseAuth(), email, password),
      ),
    [runAuthAction],
  );
  const loginWithGoogle = useCallback(
    () =>
      runAuthAction(() =>
        signInWithPopup(getFirebaseAuth(), new GoogleAuthProvider()),
      ),
    [runAuthAction],
  );
  const logout = useCallback(
    () => runAuthAction(() => signOut(getFirebaseAuth())),
    [runAuthAction],
  );

  const value = useMemo(
    () => ({ user, loading, error, register, login, loginWithGoogle, logout }),
    [user, loading, error, register, login, loginWithGoogle, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}
