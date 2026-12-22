import type { Metadata } from 'next';
import { VerifyEmailCard } from '@/components/AuthForms';
import { CardNav } from '@/components/landing/CardNav';
import { createPrivateRouteMetadata } from '@/lib/seo';

export const metadata: Metadata = createPrivateRouteMetadata(
  'Email Verification',
  'Confirm ownership of your CivicLens account email address.',
);

export default function VerifyEmailPage() {
  return (
    <div className="glass-canvas flex min-h-screen flex-col text-[#191B25]">
      <CardNav />
      <main id="main-content" className="mx-auto w-full max-w-2xl flex-1 px-5 py-12 sm:px-8">
        <VerifyEmailCard />
      </main>
    </div>
  );
}
