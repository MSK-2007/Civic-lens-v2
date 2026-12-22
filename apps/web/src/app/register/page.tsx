import type { Metadata } from 'next';
import Link from 'next/link';
import { RegisterForm } from '@/components/AuthForms';
import { CardNav } from '@/components/landing/CardNav';
import { createPrivateRouteMetadata } from '@/lib/seo';

export const metadata: Metadata = createPrivateRouteMetadata(
  'Create Account',
  'Register a verified CivicLens citizen account.',
);

export default function RegisterPage() {
  return (
    <div className="glass-canvas flex min-h-screen flex-col text-[#191B25]">
      <CardNav activePath="/register" />

      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <aside className="liquid-glass-dark flex flex-col justify-between gap-6 rounded-[24px] p-8 text-white lg:col-span-5">
            <div>
              <span className="inline-flex items-center rounded-full bg-[#EFFF00] px-3 py-1 font-mono text-[11px] font-bold tracking-[0.06em] text-[#191B25] uppercase">
                Citizen Account
              </span>
              <h1 className="mt-5 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
                Create your CivicLens account
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-white/80">
                Register to report neighborhood issues, attach photos, and follow real-time
                resolution updates from city departments.
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/5 p-4 text-xs leading-relaxed text-white/90">
              Email verification is required before submitting new complaints.
            </div>
            <div className="flex items-center justify-between border-t border-white/15 pt-4 text-xs text-white/75">
              <span>Already registered?</span>
              <Link href="/login" className="font-semibold text-[#EFFF00] hover:underline">
                Sign In →
              </Link>
            </div>
          </aside>

          <div className="lg:col-span-7">
            <RegisterForm />
          </div>
        </div>
      </main>
    </div>
  );
}
