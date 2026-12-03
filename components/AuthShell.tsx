"use client";

import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import { FiArrowLeft } from "react-icons/fi";

type AuthShellProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
};

export default function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: AuthShellProps) {
  return (
    <main className="flex min-h-dvh flex-col justify-between bg-[#050608] px-4 py-6 text-[#F8FAFC] sm:px-6">
      <div className="mx-auto flex w-full max-w-md items-center justify-between">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
          aria-label="CodePocket Home"
        >
          <Image
            src="/CodePocket Tech Logo.png"
            alt="CodePocket"
            width={2137}
            height={736}
            priority
            className="h-9 w-auto sm:h-10"
          />
        </Link>

        <Link
          href="/"
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#0D1015] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/20 hover:text-white"
        >
          <FiArrowLeft className="h-3.5 w-3.5" />
          Back
        </Link>
      </div>

      <div className="mx-auto my-8 w-full max-w-md">
        <div className="cp-modal-in rounded-xl border border-white/[0.08] bg-[#0A0D12] p-6 shadow-[0_24px_64px_-16px_rgba(0,0,0,0.9)] sm:p-8">
          <div className="mb-6">
            <h1 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
              {title}
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
              {subtitle}
            </p>
          </div>

          {children}

          {footer && (
            <div className="mt-6 border-t border-white/[0.08] pt-5 text-center text-sm text-slate-400">
              {footer}
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto w-full max-w-md text-center text-xs text-slate-400">
        CodePocket Snippet Vault
      </div>
    </main>
  );
}
