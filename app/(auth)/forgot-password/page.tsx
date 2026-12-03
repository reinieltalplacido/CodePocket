"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import AuthShell from "@/components/AuthShell";
import { supabase } from "@/lib/supabase-client";
import { validateEmail } from "@/lib/validation";
import { useToast } from "@/contexts/ToastContext";
import { FiAlertCircle, FiCheckCircle, FiExternalLink, FiLoader } from "react-icons/fi";

export default function ForgotPasswordPage() {
  const { showToast } = useToast();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [devPreviewUrl, setDevPreviewUrl] = useState<string | null>(null);

  const handleEmailChange = (value: string) => {
    setEmail(value);
    setEmailError(null);
    if (value.length > 0) {
      const validation = validateEmail(value);
      if (!validation.valid) {
        setEmailError(validation.error || null);
      }
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setDevPreviewUrl(null);

    const emailValidation = validateEmail(email);
    if (!emailValidation.valid) {
      setErrorMsg(emailValidation.error || "Invalid email");
      return;
    }

    const cleanEmail = email.trim();
    setLoading(true);

    const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    if (error) {
      setLoading(false);
      setErrorMsg(error.message);
      return;
    }

    // In local development without an email provider, retrieve the generated reset link
    try {
      const previewRes = await fetch(
        `/api/auth/reset-preview?email=${encodeURIComponent(cleanEmail)}`
      );
      if (previewRes.ok) {
        const previewJson = await previewRes.json();
        if (previewJson.previewUrl) {
          setDevPreviewUrl(previewJson.previewUrl);
        }
      }
    } catch {
      // Ignore in production
    }

    setLoading(false);
    setSuccessMsg(
      "If an account exists for that email, a password reset link has been issued."
    );
    showToast("Password reset link issued", "success");
  };

  return (
    <AuthShell
      title="Reset your password"
      subtitle="Enter your account email and we will generate a secure password reset link."
      footer={
        <>
          Remember your password?{" "}
          <Link
            href="/login"
            className="font-medium text-emerald-400 transition-colors hover:text-emerald-300"
          >
            Back to sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="forgot-email"
            className="mb-1.5 block text-xs font-medium text-slate-300"
          >
            Email address
          </label>
          <input
            id="forgot-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => handleEmailChange(e.target.value)}
            placeholder="you@example.com"
            className={`min-h-[44px] w-full rounded-lg border bg-[#050608] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-400 focus:outline-none ${
              emailError
                ? "border-red-500/60 focus:border-red-400"
                : "border-white/[0.1] focus:border-emerald-500"
            }`}
          />
          {emailError && (
            <p className="mt-1 text-xs text-red-400">{emailError}</p>
          )}
        </div>

        {successMsg && (
          <div
            role="status"
            className="space-y-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3.5"
          >
            <div className="flex items-start gap-2.5">
              <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <p className="text-sm text-emerald-300">{successMsg}</p>
            </div>
            {devPreviewUrl && (
              <Link
                href={devPreviewUrl}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-[#050608] transition-colors hover:bg-emerald-400"
              >
                <span>Open Reset Link (Local Dev)</span>
                <FiExternalLink className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-lg border border-red-500/30 bg-red-500/10 p-3"
          >
            <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
            <p className="text-sm text-red-300">{errorMsg}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-[#050608] transition-colors hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <FiLoader className="h-4 w-4 animate-spin" />
              <span>Sending reset link...</span>
            </>
          ) : (
            "Send Reset Link"
          )}
        </button>
      </form>
    </AuthShell>
  );
}
