"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FiExternalLink, FiMenu, FiX } from "react-icons/fi";
import { useLenis } from "@/hooks/useLenis";
import VaultPreview from "@/components/landing/VaultPreview";
import VsCodeSyncDemo from "@/components/landing/VsCodeSyncDemo";
import { AVAILABLE_THEMES } from "@/lib/themes";

const CAPABILITIES = [
  {
    name: "Colored Folders & Multi-Tagging",
    detail:
      "Group recipes into color-coded folders and attach reusable tags so related utilities stay together.",
    spec: "6 folder colors, unlimited tags",
  },
  {
    name: "Monaco Code Editor & 7 Syntax Themes",
    detail:
      "Edit snippets with indentation preserved and switch between VS Code Dark+, Dracula, One Dark, Nord, GitHub Dark, Monokai, and Solarized Dark.",
    spec: "Powered by @monaco-editor/react",
  },
  {
    name: "Soft-Delete Archive & Recovery",
    detail:
      "Deleting a snippet moves it to Archive first. Restore it back into your vault or delete it permanently whenever you choose.",
    spec: "Non-destructive archive flow",
  },
  {
    name: "Personal API Keys for VS Code",
    detail:
      "Generate scoped cpk_ keys from your profile modal to push or fetch snippets straight from Visual Studio Code or shell scripts.",
    spec: "x-api-key authentication",
  },
];

const STARS = [
  { top: "5%", left: "9%", size: 2.5, duration: "7s", delay: "0s" },
  { top: "14%", left: "22%", size: 2, duration: "9s", delay: "-2s" },
  { top: "4%", left: "36%", size: 2.5, duration: "8s", delay: "-5s" },
  { top: "18%", left: "15%", size: 2, duration: "10s", delay: "-1s" },
  { top: "10%", left: "61%", size: 2.5, duration: "7.5s", delay: "-3s" },
  { top: "7%", left: "75%", size: 2, duration: "9.5s", delay: "-6s" },
  { top: "16%", left: "86%", size: 2.5, duration: "8.5s", delay: "-4s" },
  { top: "24%", left: "69%", size: 2, duration: "11s", delay: "-2.5s" },
  { top: "27%", left: "91%", size: 2.5, duration: "8s", delay: "-1.5s" },
  { top: "29%", left: "7%", size: 2.5, duration: "9s", delay: "-4.5s" },
  { top: "12%", left: "48%", size: 2, duration: "10.5s", delay: "-7s" },
  { top: "21%", left: "31%", size: 2.5, duration: "8.5s", delay: "-3.5s" },
  { top: "8%", left: "54%", size: 2, duration: "9.5s", delay: "-5.5s" },
  { top: "26%", left: "44%", size: 2, duration: "11.5s", delay: "-8s" },
  { top: "15%", left: "79%", size: 2.5, duration: "7.8s", delay: "-2.8s" },
  { top: "32%", left: "25%", size: 2, duration: "10s", delay: "-6.2s" },
];

export default function Home() {
  useLenis();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#050608] text-[#F8FAFC] selection:bg-[#10B981]/25 selection:text-[#F8FAFC]">
      {/* Top-Edge Curved Notch Navbar */}
      <header className="fixed inset-x-0 top-0 z-50 flex flex-col items-center pointer-events-none">
        <div className="pointer-events-auto relative flex items-center gap-1 rounded-b-[22px] bg-[#040B08] px-3 py-2 shadow-[0_14px_38px_-10px_rgba(0,0,0,0.65)] sm:gap-2 sm:px-4">
          {/* Left Concave Outer Curve */}
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="pointer-events-none absolute -left-5 top-0 h-5 w-5 text-[#040B08]"
          >
            <path d="M0,0 L20,0 L20,20 C20,8.954 11.046,0 0,0 Z" fill="currentColor" />
          </svg>

          {/* Right Concave Outer Curve */}
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="pointer-events-none absolute -right-5 top-0 h-5 w-5 text-[#040B08]"
          >
            <path d="M20,0 L0,0 L0,20 C0,8.954 8.954,0 20,0 Z" fill="currentColor" />
          </svg>

          <Link
            href="/"
            className="inline-flex min-h-[38px] shrink-0 items-center gap-2 rounded-full px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
            aria-label="CodePocket Home"
          >
            <Image
              src="/Glossy Green Code Pocket Icon.png"
              alt="CodePocket"
              width={26}
              height={26}
              priority
              className="h-6 w-6 object-contain"
            />
            <span className="font-[family-name:var(--font-bricolage)] text-sm font-semibold tracking-tight text-white">
              CodePocket
            </span>
          </Link>

          <nav
            className="hidden items-center gap-0.5 px-2 md:flex"
            aria-label="Primary navigation"
          >
            <a
              href="#preview"
              className="rounded-full px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
            >
              Preview
            </a>
            <a
              href="#vscode-sync"
              className="rounded-full px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
            >
              VS Code
            </a>
            <a
              href="#capabilities"
              className="rounded-full px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
            >
              Features
            </a>
            <Link
              href="/dashboard/help"
              className="rounded-full px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
            >
              Docs
            </Link>
            <Link
              href="/login"
              className="rounded-full px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
            >
              Sign In
            </Link>
          </nav>

          <div className="flex items-center gap-1.5">
            <Link
              href="/signup"
              className="inline-flex min-h-[36px] items-center justify-center whitespace-nowrap rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#040B08] transition-colors hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Create Vault
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.08] text-slate-200 hover:bg-white/[0.15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <FiX className="h-4 w-4" />
              ) : (
                <FiMenu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="cp-dropdown-in pointer-events-auto mt-2 w-[calc(100%-2rem)] max-w-xs rounded-2xl border border-white/[0.12] bg-[#040B08]/95 p-3 shadow-2xl backdrop-blur-md md:hidden">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              <a
                href="#preview"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-slate-200 hover:bg-white/[0.06]"
              >
                Preview
              </a>
              <a
                href="#vscode-sync"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-slate-200 hover:bg-white/[0.06]"
              >
                VS Code Sync
              </a>
              <a
                href="#capabilities"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-slate-200 hover:bg-white/[0.06]"
              >
                Features
              </a>
              <Link
                href="/dashboard/help"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-slate-200 hover:bg-white/[0.06]"
              >
                Documentation
              </Link>
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-1 flex min-h-[44px] items-center justify-center rounded-xl border border-white/[0.12] bg-white/[0.06] text-sm font-medium text-slate-100"
              >
                Sign In
              </Link>
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* Atmospheric Emerald Night Horizon Hero + Rising Vault Frame */}
        <section className="relative overflow-hidden bg-[linear-gradient(180deg,#031B13_0%,#0B5E42_45%,#073022_74%,#0A0D12_100%)] px-4 pt-28 pb-16 sm:px-6 sm:pt-32 sm:pb-24">
          {/* Falling Glowing Stars */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {STARS.map((star, idx) => (
              <span
                key={`drift-${idx}`}
                className="cp-star-drift absolute rounded-full bg-emerald-50 shadow-[0_0_8px_2px_rgba(167,243,208,0.65)]"
                style={{
                  top: star.top,
                  left: star.left,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  animationDuration: star.duration,
                  animationDelay: star.delay,
                }}
              />
            ))}
          </div>

          <div className="relative mx-auto max-w-5xl text-center">
            <h1 className="mx-auto max-w-3xl font-[family-name:var(--font-bricolage)] text-4xl font-bold leading-[1.04] tracking-[-0.03em] text-white drop-shadow-[0_2px_18px_rgba(2,16,11,0.35)] sm:text-6xl lg:text-[4rem]">
              Save the code
              <span className="mt-1 block font-[family-name:var(--font-serif)] text-[1.1em] font-normal italic tracking-[-0.02em] text-white">
                you keep rewriting.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-emerald-50/90 sm:text-base">
              CodePocket is your personal developer snippet vault. Capture functions straight from VS Code, organize with colored folders, and retrieve exact syntax in seconds.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                id="hero-cta"
                href="/signup"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#040B08] px-7 py-2.5 text-sm font-semibold text-white shadow-[0_12px_30px_-8px_rgba(0,0,0,0.65)] transition-colors hover:bg-[#0D1A14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Create Free Vault
              </Link>
              <Link
                href="/login"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/30 bg-white/15 px-6 py-2.5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Sign In
              </Link>
            </div>

            <p className="mt-4 font-mono text-xs text-emerald-50/90">
              Web Vault / VS Code Sync / 7 Syntax Themes
            </p>

            {/* Centered Product Showcase Frame */}
            <div id="preview" className="mt-10 scroll-mt-24 text-left sm:mt-12">
              <VaultPreview />
            </div>
          </div>
        </section>

        {/* Asymmetric Split: VS Code & API Key Integration */}
        <section
          id="vscode-sync"
          className="scroll-mt-24 border-y border-white/[0.08] bg-[#0A0D12] px-4 py-16 sm:px-6 sm:py-24"
        >
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-5">
              <h2 className="font-[family-name:var(--font-bricolage)] text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
                Save and insert snippets straight from VS Code.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#94A3B8]">
                Install the CodePocket Snippets extension, paste your personal API key once, and use the Command Palette to save highlighted code or insert any vault snippet directly at your cursor.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="https://marketplace.visualstudio.com/items?itemName=Reiniel.codepocket-snippets"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#10B981] px-5 py-2.5 text-sm font-semibold text-[#050608] transition-colors hover:bg-[#34D399] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0D12]"
                >
                  <span>Install VS Code Extension</span>
                  <FiExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/dashboard/help"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/[0.14] bg-[#11151B] px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-emerald-500/40 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
                >
                  <span>Read Extension Guide</span>
                </Link>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <VsCodeSyncDemo />
            </div>
          </div>
        </section>

        {/* Architectural Ledger */}
        <section id="capabilities" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <h2 className="font-[family-name:var(--font-bricolage)] text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
                Everything included in your vault.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#94A3B8]">
                Built around personal snippet management, fast search, and reliable recovery rather than social clutter.
              </p>
            </div>

            <div className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {CAPABILITIES.map((item) => (
                <div
                  key={item.name}
                  className="grid gap-3 py-6 md:grid-cols-12 md:items-baseline"
                >
                  <h3 className="font-[family-name:var(--font-bricolage)] text-lg font-semibold text-white md:col-span-4">
                    {item.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#94A3B8] md:col-span-5">
                    {item.detail}
                  </p>
                  <div className="font-mono text-xs font-medium text-[#34D399] md:col-span-3 md:text-right">
                    {item.spec}
                  </div>
                </div>
              ))}
            </div>

            {/* Real Syntax Theme Swatches */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/[0.1] bg-[#0A0D12] px-5 py-4">
              <span className="text-sm font-medium text-slate-200">
                Supported workspace syntax themes
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {AVAILABLE_THEMES.map((t) => (
                  <span
                    key={t.id}
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.1] bg-[#11151B] px-2.5 py-1 text-xs font-medium text-slate-200"
                  >
                    <span
                      className="inline-flex h-3 w-3 items-center justify-center rounded-full border border-white/20"
                      style={{ backgroundColor: t.preview.background }}
                      aria-hidden="true"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: t.preview.keyword }}
                      />
                    </span>
                    {t.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Grounded Closing CTA */}
        <section className="border-t border-white/[0.08] bg-[#0A0D12] px-4 py-16 sm:px-6">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
                Ready to organize your snippets in one place?
              </h2>
              <p className="mt-2 text-sm text-[#94A3B8]">
                Create an account to start saving snippets on the web or pair your VS Code editor with an API key.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/signup"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#10B981] px-6 py-2.5 text-sm font-semibold text-[#050608] transition-colors hover:bg-[#34D399] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0D12]"
              >
                Create Free Vault
              </Link>
              <Link
                href="/dashboard/help"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/[0.14] bg-[#11151B] px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-white/25 hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
              >
                Open Documentation
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Direct Footer */}
      <footer className="border-t border-white/[0.08] bg-[#050608] px-4 py-8 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 text-xs text-[#94A3B8] sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <Image
              src="/Glossy Green Code Pocket Icon.png"
              alt=""
              width={20}
              height={20}
              className="h-5 w-5 object-contain"
              aria-hidden="true"
            />
            <span className="font-semibold text-slate-200">CodePocket</span>
            <span className="mx-1" aria-hidden="true">/</span>
            <span>Personal code snippet vault</span>
          </div>

          <nav className="flex flex-wrap items-center gap-5" aria-label="Footer navigation">
            <a href="#preview" className="py-1 transition-colors hover:text-white">
              Preview
            </a>
            <a href="#vscode-sync" className="py-1 transition-colors hover:text-white">
              VS Code Sync
            </a>
            <Link href="/dashboard/help" className="py-1 transition-colors hover:text-white">
              Docs
            </Link>
            <Link href="/login" className="py-1 transition-colors hover:text-white">
              Sign In
            </Link>
            <Link href="/signup" className="py-1 transition-colors hover:text-white">
              Sign Up
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
