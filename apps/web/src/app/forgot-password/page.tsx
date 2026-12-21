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
    <div className="min-h-screen bg-[#F8F9FC] text-[#14172B]">
      <header className="border-b border-[#E4E6F0] bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#5B45F5] to-[#6D59F8] text-sm font-bold text-white shadow-xs">
              C
            </span>
            <span className="text-lg font-bold tracking-tight text-[#14172B]">CivicLens</span>
          </Link>
          <Link
            href="/login"
            className="cl-focusable inline-flex min-h-10 items-center rounded-xl border border-[#E4E6F0] bg-white px-4 py-2 text-sm font-semibold text-[#14172B] transition-colors hover:bg-[#F8F9FC]"
          >
            Back to Sign In
          </Link>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-5xl px-5 py-12 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-[#E4E6F0] bg-white p-7 shadow-xs lg:col-span-5">
            <span className="inline-flex items-center rounded-full bg-[#EEEBFF] px-3 py-1 text-xs font-semibold text-[#5B45F5]">
              Password Recovery
            </span>
            <h1 className="mt-4 text-2xl font-bold tracking-tight text-[#14172B]">
              Reset your password
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#5B6178]">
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
