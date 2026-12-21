import type { Metadata } from 'next';
import Link from 'next/link';
import { RegisterForm } from '@/components/AuthForms';
import { createPrivateRouteMetadata } from '@/lib/seo';

export const metadata: Metadata = createPrivateRouteMetadata(
  'Create Account',
  'Register a verified CivicLens citizen account.',
);

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-[#F8F9FC] text-[#14172B]">
      <header className="border-b border-[#E4E6F0] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#5B45F5] to-[#6D59F8] text-sm font-bold text-white shadow-xs">
              C
            </span>
            <span className="text-lg font-bold tracking-tight text-[#14172B]">CivicLens</span>
          </Link>
          <div className="flex items-center gap-2.5">
            <Link
              href="/login"
              className="cl-focusable inline-flex min-h-10 items-center rounded-xl bg-[#EEEBFF] px-4 py-2 text-sm font-semibold text-[#5B45F5] transition-colors hover:bg-[#E4DFFF]"
            >
              Sign In
            </Link>
            <Link
              href="/"
              className="cl-focusable inline-flex min-h-10 items-center rounded-xl border border-[#E4E6F0] bg-white px-4 py-2 text-sm font-semibold text-[#14172B] transition-colors hover:bg-[#F8F9FC]"
            >
              Home
            </Link>
          </div>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <aside className="flex flex-col justify-between gap-6 rounded-2xl bg-gradient-to-br from-[#5B45F5] to-[#6D59F8] p-8 text-white shadow-sm lg:col-span-5">
            <div>
              <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
                Citizen Account
              </span>
              <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
                Create your CivicLens account
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-white/85">
                Register to report neighborhood issues, attach photos, and follow real-time
                resolution updates from city departments.
              </p>
            </div>
            <div className="rounded-xl bg-white/10 p-4 text-xs leading-relaxed text-white/90">
              Email verification is required before submitting new complaints.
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
