import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { LoginForm } from '@/components/AuthForms';
import { CardNav } from '@/components/landing/CardNav';
import { createPrivateRouteMetadata } from '@/lib/seo';

export const metadata: Metadata = createPrivateRouteMetadata(
  'Sign In',
  'Sign in to your CivicLens citizen, officer, or administrator portal.',
);

export default function LoginPage() {
  return (
    <div className="glass-canvas flex min-h-screen flex-col text-[#191B25]">
      <CardNav activePath="/login" />

      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <aside className="liquid-glass-dark flex flex-col justify-between gap-6 rounded-[24px] p-8 text-white lg:col-span-5">
            <div>
              <span className="inline-flex items-center rounded-full bg-[#EFFF00] px-3 py-1 font-mono text-[11px] font-bold tracking-[0.06em] text-[#191B25] uppercase">
                Secure Portal Access
              </span>
              <h1 className="mt-5 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
                Welcome back to CivicLens
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-white/80">
                Sign in to report civic issues, track resolution progress, or manage your
                department&apos;s complaint queue. You&apos;ll be routed automatically to your
                workspace.
              </p>
            </div>
            <div className="space-y-2.5 rounded-2xl border border-white/15 bg-white/5 p-4 text-xs text-white/90">
              <div className="flex items-center justify-between">
                <span className="text-white/70">Citizens</span>
                <span className="font-semibold">Report & track issues</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/70">Officers</span>
                <span className="font-semibold">Department resolution queue</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/70">Administrators</span>
                <span className="font-semibold">Platform & user governance</span>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-white/15 pt-4 text-xs text-white/75">
              <span>New to CivicLens?</span>
              <Link href="/register" className="font-semibold text-[#EFFF00] hover:underline">
                Create Account →
              </Link>
            </div>
          </aside>

          <div className="lg:col-span-7">
            <Suspense fallback={null}>
              <LoginForm />
            </Suspense>
          </div>
        </div>
      </main>
    </div>
  );
}
