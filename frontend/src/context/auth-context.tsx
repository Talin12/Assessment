"use client";

/**
 * Authentication context. Holds the current user, exposes login/signup/logout,
 * and restores the session from stored tokens on page load so authentication
 * survives refreshes.
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import * as api from "@/lib/api";
import { clearTokens, getAccessToken, setTokens } from "@/lib/token-storage";
import type { User } from "@/types/auth";
import type { LoginInput, SignupInput } from "@/lib/validations/auth";

interface AuthContextValue {
  user: User | null;
  /** True while the stored session is being restored on initial load. */
  isLoading: boolean;
  login: (input: LoginInput) => Promise<void>;
  signup: (input: SignupInput) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore the session on mount. apiFetch transparently refreshes an
  // expired access token, so this succeeds as long as the refresh token is valid.
  useEffect(() => {
    if (!getAccessToken()) {
      setIsLoading(false);
      return;
    }
    api
      .getMe()
      .then(({ user }) => setUser(user))
      .catch(() => clearTokens())
      .finally(() => setIsLoading(false));
  }, []);

  const login = useCallback(async (input: LoginInput) => {
    const { user, tokens } = await api.login(input);
    setTokens(tokens);
    setUser(user);
  }, []);

  const signup = useCallback(async (input: SignupInput) => {
    const { user, tokens } = await api.signup(input);
    setTokens(tokens);
    setUser(user);
  }, []);

  const logout = useCallback(() => {
    clearTokens();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, isLoading, login, signup, logout }),
    [user, isLoading, login, signup, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
