"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { clearToken, getToken } from "@/lib/auth";
import {
  fetchMe,
  sendOtp as apiSendOtp,
  verifyOtp as apiVerifyOtp,
  type AuthUser,
  type OtpSendResponse,
  type OtpVerifyResponse,
} from "@/lib/authApi";

interface AuthContextValue {
  user: AuthUser | null;
  isLoggedIn: boolean;
  isHydrated: boolean;
  sendOtp: (mobile: string) => Promise<OtpSendResponse>;
  verifyOtp: (requestId: string, code: string) => Promise<OtpVerifyResponse>;
  logout: () => void;
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  const refresh = useCallback(async () => {
    if (!getToken()) {
      setUser(null);
      return;
    }
    try {
      const me = await fetchMe();
      setUser(me);
    } catch {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    refresh().finally(() => setIsHydrated(true));
  }, [refresh]);

  const sendOtp = useCallback((mobile: string) => apiSendOtp(mobile), []);

  const verifyOtp = useCallback(async (requestId: string, code: string) => {
    const data = await apiVerifyOtp(requestId, code);
    setUser(data.user);
    return data;
  }, []);

  const logout = useCallback(() => {
    clearToken();
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isLoggedIn: !!user,
      isHydrated,
      sendOtp,
      verifyOtp,
      logout,
      refresh,
    }),
    [user, isHydrated, sendOtp, verifyOtp, logout, refresh],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}