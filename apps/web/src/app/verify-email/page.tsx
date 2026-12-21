import type { Metadata } from 'next';
import Link from 'next/link';
import { VerifyEmailCard } from '@/components/AuthForms';
import { createPrivateRouteMetadata } from '@/lib/seo';

export const metadata: Metadata = createPrivateRouteMetadata(
  'Email Verification',
  'Confirm ownership of your CivicLens account email address.',
);

export default function VerifyEmailPage() {
  return (
    <div className="min-h-screen bg-[#F8F9FC] text-[#14172B]">
      <header className="border-b border-[#E4E6F0] bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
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
            Sign In
          </Link>
        </div>
      </header>
      <main id="main-content" className="mx-auto max-w-2xl px-5 py-12 sm:px-8">
        <VerifyEmailCard />
      </main>
    </div>
  );
}
