"use client";

import Link from "next/link";
import { useState } from "react";
import OtpLoginModal from "@/components/auth/OtpLoginModal";
import { useAuth } from "@/hooks/useAuth";

function maskMobile(mobile: string): string {
  if (mobile.length < 11) return mobile;
  return `${mobile.slice(0, 4)}••••${mobile.slice(-3)}`;
}

export default function UserMenu() {
  const { user, isLoggedIn, isHydrated, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  if (!isHydrated) {
    return <div className="h-10 w-20" aria-hidden />;
  }

  if (!isLoggedIn) {
    return (
      <>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-slate-800"
        >
          <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 17l5-5-5-5M21 12H9M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
          </svg>
          Login
        </button>
        <OtpLoginModal open={open} onClose={() => setOpen(false)} />
      </>
    );
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setMenuOpen((v) => !v)}
        onBlur={() => setTimeout(() => setMenuOpen(false), 150)}
        className="inline-flex h-10 items-center gap-2 rounded-full bg-slate-100 px-3 text-sm font-medium text-slate-900 hover:bg-slate-200"
        aria-label={`Account menu — logged in as ${user?.mobile}`}
      >
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
          {user?.mobile?.slice(-2) ?? "👤"}
        </span>
        <span className="hidden font-mono text-xs sm:inline">{user ? maskMobile(user.mobile) : ""}</span>
      </button>

      {menuOpen && (
        <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
          <div className="border-b border-slate-100 px-4 py-3">
            <p className="text-xs text-slate-500">Signed in as</p>
            <p className="font-mono text-sm font-semibold text-slate-900">{user?.mobile}</p>
          </div>
          <Link
            href="/users/orders"
            className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50"
            onMouseDown={(e) => e.preventDefault()}
          >
            My orders
          </Link>
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              logout();
              setMenuOpen(false);
            }}
            className="block w-full px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}