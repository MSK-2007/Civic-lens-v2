import type { Metadata } from 'next';
import { ResetPasswordForm } from '@/components/AuthForms';
import { CardNav } from '@/components/landing/CardNav';
import { createPrivateRouteMetadata } from '@/lib/seo';

export const metadata: Metadata = createPrivateRouteMetadata(
  'Reset Password',
  'Set a new password for your CivicLens account.',
);

export default function ResetPasswordPage() {
  return (
    <div className="glass-canvas flex min-h-screen flex-col text-[#191B25]">
      <CardNav />
      <main id="main-content" className="mx-auto w-full max-w-2xl flex-1 px-5 py-12 sm:px-8">
        <ResetPasswordForm />
      </main>
    </div>
  );
}
