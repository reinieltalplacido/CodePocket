"use client";

import { FormEvent, Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import AuthShell from "@/components/AuthShell";
import { supabase } from "@/lib/supabase-client";
import { validatePassword } from "@/lib/validation";
import { useToast } from "@/contexts/ToastContext";
import { FiAlertCircle, FiCheck, FiEye, FiEyeOff, FiLoader, FiX } from "react-icons/fi";

function ResetPasswordContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { showToast } = useToast();

  const token = searchParams.get("token");
  const tokenError = searchParams.get("error");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [passwordStrength, setPasswordStrength] = useState<"weak" | "medium" | "strong" | null>(null);

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    if (value.length > 0) {
      const validation = validatePassword(value);
      setPasswordStrength(validation.strength || null);
    } else {
      setPasswordStrength(null);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!token) {
      setErrorMsg("Reset token is missing. Please request a new reset link.");
      return;
    }

    const passwordValidation = validatePassword(password);
    if (!passwordValidation.valid) {
      setErrorMsg(passwordValidation.error || "Invalid password");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.updateUser({
      password,
      token,
    });

    setLoading(false);

    if (error) {
      setErrorMsg(error.message);
      return;
    }

    showToast("Password updated. Sign in with your new password.", "success");
    router.push("/login");
  };

  const isInvalidToken = !token || Boolean(tokenError);

  return (
    <AuthShell
      title="Set a new password"
      subtitle="Choose a strong password for your CodePocket account."
      footer={
        <Link
          href="/login"
          className="font-medium text-emerald-400 transition-colors hover:text-emerald-300"
        >
          Back to sign in
        </Link>
      }
    >
      {isInvalidToken ? (
        <div className="space-y-4">
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-lg border border-red-500/30 bg-red-500/10 p-3.5"
          >
            <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
            <p className="text-sm text-red-300">
              {tokenError === "INVALID_TOKEN"
                ? "This password reset link is invalid or has expired."
                : "Missing password reset token. Request a new reset link to continue."}
            </p>
          </div>

          <Link
            href="/forgot-password"
            className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-[#050608] transition-colors hover:bg-emerald-400"
          >
            Request New Reset Link
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="reset-password"
              className="mb-1.5 block text-xs font-medium text-slate-300"
            >
              New Password
            </label>
            <div className="relative">
              <input
                id="reset-password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="new-password"
                value={password}
                onChange={(e) => handlePasswordChange(e.target.value)}
                placeholder="Enter new password"
                className="min-h-[44px] w-full rounded-lg border border-white/[0.1] bg-[#050608] py-2.5 pl-3.5 pr-11 text-sm text-slate-100 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-white/[0.08] hover:text-slate-200"
              >
                {showPassword ? (
                  <FiEyeOff className="h-4 w-4" />
                ) : (
                  <FiEye className="h-4 w-4" />
                )}
              </button>
            </div>

            {password.length > 0 && (
              <div className="mt-2.5 space-y-2">
                <div className="flex gap-1">
                  <div
                    className={`h-1 flex-1 rounded-full ${
                      passwordStrength ? "bg-red-500" : "bg-white/10"
                    }`}
                  />
                  <div
                    className={`h-1 flex-1 rounded-full ${
                      passwordStrength === "medium" || passwordStrength === "strong"
                        ? "bg-amber-400"
                        : "bg-white/10"
                    }`}
                  />
                  <div
                    className={`h-1 flex-1 rounded-full ${
                      passwordStrength === "strong" ? "bg-emerald-500" : "bg-white/10"
                    }`}
                  />
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <PasswordRequirement met={password.length >= 8} text="8+ characters" />
                  <PasswordRequirement met={/[A-Z]/.test(password)} text="Uppercase letter" />
                  <PasswordRequirement met={/[a-z]/.test(password)} text="Lowercase letter" />
                  <PasswordRequirement met={/[0-9]/.test(password)} text="One number" />
                  <PasswordRequirement
                    met={/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)}
                    text="Special character"
                  />
                </div>
              </div>
            )}
          </div>

          <div>
            <label
              htmlFor="reset-confirm-password"
              className="mb-1.5 block text-xs font-medium text-slate-300"
            >
              Confirm Password
            </label>
            <div className="relative">
              <input
                id="reset-confirm-password"
                type={showConfirmPassword ? "text" : "password"}
                required
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                className={`min-h-[44px] w-full rounded-lg border bg-[#050608] py-2.5 pl-3.5 pr-11 text-sm text-slate-100 placeholder:text-slate-400 focus:outline-none ${
                  confirmPassword && password !== confirmPassword
                    ? "border-red-500/60 focus:border-red-400"
                    : "border-white/[0.1] focus:border-emerald-500"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((v) => !v)}
                aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-white/[0.08] hover:text-slate-200"
              >
                {showConfirmPassword ? (
                  <FiEyeOff className="h-4 w-4" />
                ) : (
                  <FiEye className="h-4 w-4" />
                )}
              </button>
            </div>
            {confirmPassword && password !== confirmPassword && (
              <p className="mt-1 text-xs text-red-400">Passwords do not match</p>
            )}
          </div>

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
                <span>Updating password...</span>
              </>
            ) : (
              "Update Password"
            )}
          </button>
        </form>
      )}
    </AuthShell>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-[#050608] text-sm text-slate-400">
          Loading reset form...
        </div>
      }
    >
      <ResetPasswordContent />
    </Suspense>
  );
}

function PasswordRequirement({ met, text }: { met: boolean; text: string }) {
  return (
    <div className="flex items-center gap-1.5 text-xs">
      {met ? (
        <FiCheck className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
      ) : (
        <FiX className="h-3.5 w-3.5 shrink-0 text-slate-400" />
      )}
      <span className={met ? "text-emerald-400" : "text-slate-400"}>{text}</span>
    </div>
  );
}
