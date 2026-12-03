"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthShell from "@/components/AuthShell";
import { supabase } from "@/lib/supabase-client";
import { logger } from "@/lib/logger";
import { useToast } from "@/contexts/ToastContext";
import { FiAlertCircle, FiCheck, FiEye, FiEyeOff, FiLoader } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";

export default function LoginPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleGoogleSignIn = async () => {
    setErrorMsg(null);
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
        },
      });

      if (error) {
        setErrorMsg(error.message);
        setLoading(false);
      } else {
        logger.auth.oauthAttempt("google");
      }
    } catch {
      setErrorMsg("Failed to initialize Google sign-in");
      setLoading(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!email.trim() || !password) {
      setErrorMsg("Please enter both email and password");
      return;
    }

    setLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    setLoading(false);

    if (error) {
      setErrorMsg(error.message);
      logger.auth.failedLogin(email, error.message);
      return;
    }

    if (data.user) {
      logger.auth.login(data.user.id, { keepSignedIn });
    }

    showToast("Signed in", "success");
    router.push("/dashboard");
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to access your saved snippets and folders."
      footer={
        <>
          New to CodePocket?{" "}
          <Link
            href="/signup"
            className="font-medium text-emerald-400 transition-colors hover:text-emerald-300"
          >
            Create an account
          </Link>
        </>
      }
    >
      <div className="space-y-5">
        {/* Google Sign-In */}
        <button
          type="button"
          onClick={() => void handleGoogleSignIn()}
          disabled={loading}
          className="flex min-h-[44px] w-full items-center justify-center gap-3 rounded-lg border border-white/[0.12] bg-[#0D1015] px-4 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-white/25 hover:bg-white/[0.06] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <FcGoogle className="h-5 w-5 shrink-0" />
          <span>Continue with Google</span>
        </button>

        {/* Divider */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/[0.08]" />
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="bg-[#0A0D12] px-3 text-slate-400">
              or sign in with email
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="login-email"
              className="mb-1.5 block text-xs font-medium text-slate-300"
            >
              Email address
            </label>
            <input
              id="login-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder="you@example.com"
              className="min-h-[44px] w-full rounded-lg border border-white/[0.1] bg-[#050608] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="login-password"
                className="text-xs font-medium text-slate-300"
              >
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-xs font-medium text-emerald-400 transition-colors hover:text-emerald-300"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="Enter your password"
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
          </div>

          <label
            htmlFor="keepSignedIn"
            className="flex min-h-[36px] cursor-pointer items-center gap-2.5 select-none text-sm text-slate-300"
          >
            <span className="relative flex items-center">
              <input
                type="checkbox"
                id="keepSignedIn"
                checked={keepSignedIn}
                onChange={(e) => setKeepSignedIn(e.target.checked)}
                className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-white/20 bg-[#050608] transition-colors checked:border-emerald-500 checked:bg-emerald-500"
              />
              <FiCheck className="pointer-events-none absolute left-0.5 top-0.5 h-4 w-4 text-[#050608] opacity-0 transition-opacity peer-checked:opacity-100" />
            </span>
            <span>Keep me signed in</span>
          </label>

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
                <span>Signing in...</span>
              </>
            ) : (
              "Sign in"
            )}
          </button>
        </form>
      </div>
    </AuthShell>
  );
}
