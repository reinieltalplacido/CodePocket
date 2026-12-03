"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthShell from "@/components/AuthShell";
import Modal from "@/components/Modal";
import { supabase } from "@/lib/supabase-client";
import { validateEmail, validatePassword } from "@/lib/validation";
import { logger } from "@/lib/logger";
import { useToast } from "@/contexts/ToastContext";
import { FiAlertCircle, FiArrowDown, FiCheck, FiEye, FiEyeOff, FiLoader, FiX } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";

export default function SignupPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [passwordStrength, setPasswordStrength] = useState<"weak" | "medium" | "strong" | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [hasScrolledToBottom, setHasScrolledToBottom] = useState(false);
  const [hasAcceptedTerms, setHasAcceptedTerms] = useState(false);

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

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    if (value.length > 0) {
      const validation = validatePassword(value);
      setPasswordStrength(validation.strength || null);
    } else {
      setPasswordStrength(null);
    }
  };

  const handleTermsScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const bottom = target.scrollHeight - target.scrollTop <= target.clientHeight + 12;
    if (bottom && !hasScrolledToBottom) {
      setHasScrolledToBottom(true);
    }
  };

  const handleAcceptTerms = () => {
    setHasAcceptedTerms(true);
    setShowTermsModal(false);
    setHasScrolledToBottom(false);
  };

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
      }
    } catch {
      setErrorMsg("Failed to initialize Google sign-in");
      setLoading(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!hasAcceptedTerms) {
      setErrorMsg("Please accept the Terms of Service to continue");
      return;
    }

    if (!username || username.trim().length < 3) {
      setErrorMsg("Username must be at least 3 characters");
      return;
    }

    const emailValidation = validateEmail(email);
    if (!emailValidation.valid) {
      setErrorMsg(emailValidation.error || "Invalid email");
      return;
    }

    const passwordValidation = validatePassword(password);
    if (!passwordValidation.valid) {
      setErrorMsg(passwordValidation.error || "Invalid password");
      return;
    }

    setLoading(true);

    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          username: username.trim().toLowerCase(),
        },
      },
    });

    if (error) {
      setLoading(false);
      setErrorMsg(error.message);
      return;
    }

    if (data.user) {
      const { error: profileError } = await supabase.from("profiles").insert({
        user_id: data.user.id,
        username: username.trim().toLowerCase(),
        display_name: username.trim(),
      });

      if (profileError) {
        console.error("Profile creation error:", profileError);
      }

      logger.auth.signup(data.user.id, { username: username.trim(), email });
    }

    setLoading(false);
    showToast("Account created", "success");
    router.push("/dashboard");
  };

  return (
    <>
      <AuthShell
        title="Create your account"
        subtitle="Store, organize, and sync your reusable snippets across web and VS Code."
        footer={
          <>
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-emerald-400 transition-colors hover:text-emerald-300"
            >
              Sign in
            </Link>
          </>
        }
      >
        <div className="space-y-5">
          <button
            type="button"
            onClick={() => void handleGoogleSignIn()}
            disabled={loading}
            className="flex min-h-[44px] w-full items-center justify-center gap-3 rounded-lg border border-white/[0.12] bg-[#0D1015] px-4 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-white/25 hover:bg-white/[0.06] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <FcGoogle className="h-5 w-5 shrink-0" />
            <span>Continue with Google</span>
          </button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/[0.08]" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-[#0A0D12] px-3 text-slate-400">
                or sign up with email
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="signup-username"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Username
              </label>
              <input
                id="signup-username"
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="johndoe"
                minLength={3}
                maxLength={20}
                className="min-h-[44px] w-full rounded-lg border border-white/[0.1] bg-[#050608] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="signup-email"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Email address
              </label>
              <input
                id="signup-email"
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

            <div>
              <label
                htmlFor="signup-password"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="signup-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => handlePasswordChange(e.target.value)}
                  placeholder="Create a strong password"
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

            <button
              type="button"
              onClick={() => setShowTermsModal(true)}
              className="flex min-h-[44px] w-full items-center gap-2.5 rounded-lg border border-white/[0.08] bg-[#0D1015] px-3.5 py-2.5 text-left text-sm transition-colors hover:border-white/20"
            >
              {hasAcceptedTerms ? (
                <FiCheck className="h-4 w-4 shrink-0 text-emerald-400" />
              ) : (
                <span className="h-4 w-4 shrink-0 rounded border border-white/25" />
              )}
              <span className={hasAcceptedTerms ? "text-slate-200" : "text-emerald-400"}>
                {hasAcceptedTerms
                  ? "Terms of Service accepted"
                  : "Read and accept Terms of Service"}
              </span>
            </button>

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
                  <span>Creating account...</span>
                </>
              ) : (
                "Create account"
              )}
            </button>
          </form>
        </div>
      </AuthShell>

      <Modal
        isOpen={showTermsModal}
        onClose={() => setShowTermsModal(false)}
        title="Terms of Service"
        subtitle="Please read to the bottom before accepting."
        size="lg"
      >
        <div className="space-y-4">
          <div
            onScroll={handleTermsScroll}
            className="custom-scrollbar max-h-80 overflow-y-auto rounded-xl border border-white/[0.08] bg-[#050608] p-4 text-sm leading-relaxed text-slate-300"
          >
            <h3 className="mb-2 font-semibold text-slate-100">1. Acceptance of Terms</h3>
            <p className="mb-4">
              By accessing and using CodePocket, you accept and agree to be bound by the terms and provisions of this agreement.
            </p>
            <h3 className="mb-2 font-semibold text-slate-100">2. Use License</h3>
            <p className="mb-4">
              Permission is granted to use CodePocket for personal or team snippet storage and organization in accordance with these terms.
            </p>
            <h3 className="mb-2 font-semibold text-slate-100">3. User Account</h3>
            <p className="mb-4">
              You are responsible for maintaining the confidentiality of your account credentials and personal API keys.
            </p>
            <h3 className="mb-2 font-semibold text-slate-100">4. Content Ownership</h3>
            <p className="mb-4">
              You retain all rights to the code snippets and content you store in CodePocket.
            </p>
            <h3 className="mb-2 font-semibold text-slate-100">5. Privacy</h3>
            <p className="mb-4">
              We collect and use account data only to provide authentication, storage, and synchronization features.
            </p>
            <h3 className="mb-2 font-semibold text-slate-100">6. Prohibited Uses</h3>
            <p className="mb-4">
              You may not use CodePocket for unlawful activities or attempt unauthorized access to other users&apos; vaults.
            </p>
            <h3 className="mb-2 font-semibold text-slate-100">7. Termination</h3>
            <p className="mb-4">
              We may suspend accounts that violate these terms or abuse platform resources.
            </p>
            <h3 className="mb-2 font-semibold text-slate-100">8. Limitation of Liability</h3>
            <p>
              CodePocket is provided as-is without liability for indirect or consequential damages.
            </p>
          </div>

          {!hasScrolledToBottom && (
            <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400">
              <span>Scroll to bottom to enable acceptance</span>
              <FiArrowDown className="h-3.5 w-3.5" />
            </div>
          )}

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowTermsModal(false)}
              className="min-h-[40px] rounded-lg border border-white/[0.1] bg-[#0D1015] px-4 py-2 text-sm font-medium text-slate-300 hover:bg-white/[0.06]"
            >
              Close
            </button>
            <button
              type="button"
              onClick={handleAcceptTerms}
              disabled={!hasScrolledToBottom}
              className="min-h-[40px] rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-[#050608] transition-colors hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-45"
            >
              {hasScrolledToBottom ? "Accept Terms" : "Scroll to Accept"}
            </button>
          </div>
        </div>
      </Modal>
    </>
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
