import type { Metadata } from 'next';
import { ForgotPasswordForm } from '@/components/AuthForms';
import { CardNav } from '@/components/landing/CardNav';
import { createPrivateRouteMetadata } from '@/lib/seo';

export const metadata: Metadata = createPrivateRouteMetadata(
  'Password Recovery',
  'Request a CivicLens password recovery link.',
);

export default function ForgotPasswordPage() {
  return (
    <div className="glass-canvas flex min-h-screen flex-col text-[#191B25]">
      <CardNav />

      <main id="main-content" className="mx-auto w-full max-w-5xl flex-1 px-5 py-12 sm:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="liquid-glass-strong rounded-[24px] p-7 lg:col-span-5">
            <span className="inline-flex items-center rounded-full bg-[#E8EDFF] px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.06em] text-[#00228A] uppercase">
              Password Recovery
            </span>
            <h1 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em] text-[#191B25]">
              Reset your password
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#434657]">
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
