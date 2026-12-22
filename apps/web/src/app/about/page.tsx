import type { Metadata } from 'next';
import Link from 'next/link';
import { DEPARTMENT_SEED_DATA } from '@civiclens/business-logic';
import { AboutHeader } from '@/components/about/AboutHeader';
import { LandingFooter } from '@/components/landing/LandingFooter';
import { PRODUCTION_SITE_URL, SITE_NAME } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'About CivicLens',
  description:
    'Learn how CivicLens connects citizens and municipal departments for transparent civic issue reporting, prioritization, and resolution.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: `About ${SITE_NAME}`,
    description:
      'Learn how CivicLens connects citizens and municipal departments for transparent civic issue reporting, prioritization, and resolution.',
    url: `${PRODUCTION_SITE_URL}/about`,
  },
};

const MISSION_PILLARS = [
  {
    index: '01',
    title: 'Why CivicLens Exists',
    description:
      'Public issues often go unresolved when residents do not know which department is responsible or cannot follow progress after reporting. CivicLens gives every complaint a clear owner and timeline.',
  },
  {
    index: '02',
    title: 'How Citizens Report Problems',
    description:
      'Submit reports with exact location details and supporting photos, receive a unique reference ID, and follow status updates as municipal teams review and resolve each issue.',
  },
  {
    index: '03',
    title: 'How Departments Manage Complaints',
    description:
      'Authorized municipal officers review incoming reports by department, prioritize urgent hazards, assign field teams, and update resolution milestones within SLA targets.',
  },
  {
    index: '04',
    title: 'Transparency & Accountability',
    description:
      'Every status transition is recorded in a chronological timeline with notifications, giving residents clear visibility without guesswork.',
  },
] as const;

export default function AboutPage() {
  return (
    <div className="glass-canvas flex min-h-screen flex-col text-[#191B25]">
      <AboutHeader />

      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="border-b border-[#D5D7E6]/60 pt-12 pb-16 sm:pt-16 sm:pb-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
            <span className="inline-flex items-center rounded-full bg-[#E8EDFF] px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#00228A] uppercase">
              About CivicLens
            </span>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-[-0.03em] text-[#191B25] sm:text-5xl">
              Clear Civic Reporting & Trackable Resolution.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-[1.7] text-[#434657] sm:text-lg">
              CivicLens bridges the gap between neighborhoods and municipal departments with
              structured intake, intelligent routing, and verifiable resolution timelines.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/citizen/complaints/new"
                className="cl-focusable inline-flex min-h-11 items-center justify-center rounded-full bg-[#0047FF] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(0,71,255,0.45)] transition-colors hover:bg-[#0035C5]"
              >
                Report an Issue
              </Link>
              <Link
                href="/login"
                className="cl-focusable liquid-glass inline-flex min-h-11 items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold text-[#191B25] transition-colors hover:bg-white/85"
              >
                Sign In
              </Link>
            </div>
          </div>
        </section>

        {/* Mission Pillars */}
        <section className="border-b border-[#D5D7E6]/60 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
            <div className="grid gap-6 md:grid-cols-2">
              {MISSION_PILLARS.map((pillar) => (
                <article key={pillar.index} className="liquid-glass-strong rounded-2xl p-6">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.1em] text-[#0047FF]">
                    PILLAR {pillar.index}
                  </span>
                  <h2 className="mt-2 font-display text-xl font-bold tracking-[-0.02em] text-[#191B25]">
                    {pillar.title}
                  </h2>
                  <p className="mt-2 text-sm leading-[1.7] text-[#434657]">{pillar.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Supported Categories */}
        <section className="border-b border-[#D5D7E6]/60 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
            <span className="inline-flex items-center rounded-full bg-[#E8EDFF] px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#00228A] uppercase">
              Municipal Scope
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#191B25]">
              Supported Civic Categories
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#434657]">
              Every report is routed to one of six municipal service departments with defined SLA
              targets.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {DEPARTMENT_SEED_DATA.map((dept) => (
                <div key={dept.slug} className="liquid-glass rounded-2xl p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-[#191B25]">{dept.name}</h3>
                    <span className="rounded-full bg-[#E8EDFF] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#00228A]">
                      {dept.slaTargetHours}h SLA
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#434657]">{dept.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Dark Glass CTA */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
            <div className="liquid-glass-dark flex flex-col justify-between gap-6 rounded-[28px] p-8 text-white sm:p-12 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h2 className="font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
                  Help keep public infrastructure safe and responsive.
                </h2>
                <p className="mt-2 text-sm text-white/80">
                  Submit your first civic report or sign in to monitor active neighborhood cases.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/citizen/complaints/new"
                  className="cl-focusable inline-flex min-h-11 items-center justify-center rounded-full bg-[#EFFF00] px-6 py-2.5 text-sm font-bold text-[#191B25]"
                >
                  Report an Issue
                </Link>
                <Link
                  href="/register"
                  className="cl-focusable inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white hover:bg-white/20"
                >
                  Register
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}
