"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { getApiErrorCode, getApiErrorMessage } from "@/lib/api";

type Step = "phone" | "code";

interface Props {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  title?: string;
}

const RESEND_COOLDOWN = 60;

export default function OtpLoginModal({ open, onClose, onSuccess, title = "Login" }: Props) {
  const { sendOtp, verifyOtp } = useAuth();

  const [step, setStep] = useState<Step>("phone");
  const [mobile, setMobile] = useState("");
  const [code, setCode] = useState("");
  const [requestId, setRequestId] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const phoneInputRef = useRef<HTMLInputElement>(null);
  const codeInputRef = useRef<HTMLInputElement>(null);

  const phoneIsValid = /^01\d{9}$/.test(mobile);
  const codeIsValid = /^\d{6}$/.test(code);

  const reset = useCallback(() => {
    setStep("phone");
    setMobile("");
    setCode("");
    setRequestId(null);
    setCooldown(0);
    setError(null);
    setLoading(false);
  }, []);

  const handleClose = useCallback(() => {
    reset();
    onClose();
  }, [reset, onClose]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, handleClose]);

  useEffect(() => {
    if (!open) return;
    if (step === "phone") phoneInputRef.current?.focus();
    if (step === "code") codeInputRef.current?.focus();
  }, [open, step]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const handleSend = async (resend = false) => {
    if (!phoneIsValid || loading) return;
    setError(null);
    setLoading(true);
    try {
      const res = await sendOtp(mobile);
      setRequestId(res.requestId);
      setStep("code");
      setCooldown(RESEND_COOLDOWN);
      if (resend) setCode("");
    } catch (err) {
      const code = getApiErrorCode(err);
      if (code === "too_many_requests") {
        setError("Please wait before requesting another code.");
        setCooldown(RESEND_COOLDOWN);
      } else {
        setError(getApiErrorMessage(err, "Could not send code. Try again."));
      }
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    if (!codeIsValid || !requestId || loading) return;
    setError(null);
    setLoading(true);
    try {
      await verifyOtp(requestId, code);
      onSuccess?.();
      handleClose();
    } catch (err) {
      const errCode = getApiErrorCode(err);
      if (errCode === "expired" || errCode === "max_attempts") {
        setError(
          errCode === "expired"
            ? "Code expired. Please request a new one."
            : "Too many attempts. Please request a new code.",
        );
        setStep("phone");
        setRequestId(null);
        setCode("");
      } else if (errCode === "invalid_code") {
        setError("Incorrect code. Please try again.");
      } else {
        setError(getApiErrorMessage(err, "Verification failed."));
      }
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="otp-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
        onClick={handleClose}
        aria-hidden
      />

      <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-900"
        >
          <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M6 18L18 6" />
          </svg>
        </button>

        <h2 id="otp-modal-title" className="text-xl font-bold text-slate-900">
          {title}
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          {step === "phone"
            ? "Verify your mobile number to continue."
            : `Enter the 6-digit code sent to ${mobile}`}
        </p>

        {step === "phone" && (
          <div className="mt-6 space-y-3">
            <label htmlFor="modal-mobile" className="block text-sm font-medium text-slate-700">
              Mobile number <span aria-hidden className="text-red-500">*</span>
            </label>
            <input
              id="modal-mobile"
              ref={phoneInputRef}
              type="tel"
              inputMode="numeric"
              placeholder="01XXXXXXXXX"
              value={mobile}
              onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 11))}
              onKeyDown={(e) => {
                if (e.key === "Enter" && phoneIsValid && !loading) handleSend();
              }}
              maxLength={11}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <p className="text-xs text-slate-500">
              11 digits starting with 01. Standard BD mobile format.
            </p>
            <button
              type="button"
              onClick={() => handleSend(false)}
              disabled={!phoneIsValid || loading}
              className="w-full rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Sending…" : "Send code"}
            </button>
          </div>
        )}

        {step === "code" && (
          <div className="mt-6 space-y-3">
            <label htmlFor="modal-code" className="block text-sm font-medium text-slate-700">
              6-digit code <span aria-hidden className="text-red-500">*</span>
            </label>
            <input
              id="modal-code"
              ref={codeInputRef}
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              placeholder="••••••"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
              onKeyDown={(e) => {
                if (e.key === "Enter" && codeIsValid && !loading) handleVerify();
              }}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-center font-mono text-2xl tracking-[0.4em] text-slate-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <button
              type="button"
              onClick={handleVerify}
              disabled={!codeIsValid || loading}
              className="w-full rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Verifying…" : "Verify & Login"}
            </button>
            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={() => {
                  setStep("phone");
                  setCode("");
                  setError(null);
                }}
                className="font-medium text-slate-600 hover:text-slate-900"
              >
                ← Change number
              </button>
              {cooldown > 0 ? (
                <span className="text-slate-500">Resend in {cooldown}s</span>
              ) : (
                <button
                  type="button"
                  onClick={() => handleSend(true)}
                  disabled={loading}
                  className="font-medium text-primary hover:text-primary-hover disabled:opacity-50"
                >
                  Resend code
                </button>
              )}
            </div>
          </div>
        )}

        {error && (
          <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}