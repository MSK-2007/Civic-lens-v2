import type { Metadata } from 'next';
import Link from 'next/link';
import { ForgotPasswordForm } from '@/components/AuthForms';
import { createPrivateRouteMetadata } from '@/lib/seo';

export const metadata: Metadata = createPrivateRouteMetadata(
  'Password Recovery',
  'Request a CivicLens password recovery link.',
);

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen bg-[#09090B] text-[#FAFAFA]">
      <header className="border-b border-white/[0.08] bg-[#141418]">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#141418] to-[#1D2440] text-sm font-bold text-white shadow-xs">
              C
            </span>
            <span className="text-lg font-bold tracking-tight text-[#FAFAFA]">CivicLens</span>
          </Link>
          <Link
            href="/login"
            className="cl-focusable inline-flex min-h-10 items-center rounded-xl border border-white/[0.08] bg-[#141418] px-4 py-2 text-sm font-semibold text-[#FAFAFA] transition-colors hover:bg-[#09090B]"
          >
            Back to Sign In
          </Link>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-5xl px-5 py-12 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-white/[0.08] bg-[#141418] p-7 shadow-xs lg:col-span-5">
            <span className="inline-flex items-center rounded-full bg-[#2563EB]/15 px-3 py-1 text-xs font-semibold text-[#3B82F6]">
              Password Recovery
            </span>
            <h1 className="mt-4 text-2xl font-bold tracking-tight text-[#FAFAFA]">
              Reset your password
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
              Enter your registered email address and we&apos;ll send you a secure, time-limited
              link to choose a new password.
            </p>
          </div>
          <div className="lg:col-span-7">
            <ForgotPasswordForm />
          </div>
        </div>
      </main>
    </div>
  );
}
