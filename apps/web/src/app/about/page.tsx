import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { AboutHeader } from '@/components/about/AboutHeader';
import { CivicLensMark } from '@/components/landing/CivicLensMark';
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
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.75" />
        <path
          d="M12 8v4l2.8 1.8"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    index: '02',
    title: 'How Citizens Report Problems',
    description:
      'Submit reports with exact location details and supporting photos, receive a unique reference ID, and follow status updates as municipal teams review and resolve each issue.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="9.5" r="2.2" stroke="currentColor" strokeWidth="1.75" />
      </svg>
    ),
  },
  {
    index: '03',
    title: 'How Departments Manage Complaints',
    description:
      'Authorized municipal officers review incoming reports by department, prioritize urgent hazards, assign field teams, and update resolution milestones within SLA targets.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 6h10M4 12h16M4 18h7"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <circle cx="18" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.75" />
        <circle cx="15.5" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.75" />
      </svg>
    ),
  },
  {
    index: '04',
    title: 'Transparency & Accountability',
    description:
      'Every status transition is recorded in a chronological timeline with notifications, giving residents clear visibility without guesswork.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3 5 6v6c0 4.5 3.1 7.8 7 9 3.9-1.2 7-4.5 7-9V6l-7-3Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="m9 12.2 2 2 4-4.2"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
] as const;

const PUBLIC_DEPARTMENTS: readonly {
  name: string;
  code: string;
  summary: string;
  accentBg: string;
  accentText: string;
  icon: ReactNode;
}[] = [
  {
    name: 'Roads & Infrastructure',
    code: 'ROADS',
    summary: 'Potholes, damaged pavements, and street surface hazards.',
    accentBg: 'bg-[#2563EB]/15',
    accentText: 'text-[#3B82F6]',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 20 8.5 4h7L20 20"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 6.5v2M12 11.5v2M12 16.5v2"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: 'Solid Waste Management',
    code: 'WASTE',
    summary: 'Missed waste pickups, overflowing bins, and illegal dumping.',
    accentBg: 'bg-[#2563EB]/15',
    accentText: 'text-[#93C5FD]',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6.5 7l.9 12a1 1 0 0 0 1 .9h7.2a1 1 0 0 0 1-.9L17.5 7"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Water & Drainage',
    code: 'WATER',
    summary: 'Water supply leaks, blocked drains, and localized flooding.',
    accentBg: 'bg-[#2563EB]/15',
    accentText: 'text-[#93C5FD]',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3.5S6 10.2 6 14.5a6 6 0 0 0 12 0c0-4.3-6-11-6-11Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Electricity & Streetlights',
    code: 'ELEC',
    summary: 'Broken streetlights and public electrical safety hazards.',
    accentBg: 'bg-[#2563EB]/15',
    accentText: 'text-[#3B82F6]',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M13.2 3 5.5 13h6l-.7 8 7.7-10h-6l.7-8Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Environment & Parks',
    code: 'ENV',
    summary: 'Fallen trees, green space maintenance, and urban environmental care.',
    accentBg: 'bg-[#10B981]/15',
    accentText: 'text-[#6EE7B7]',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M5 19c0-7.5 4.5-13.5 14-14 0 9.5-5.5 14-14 14Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M5 19c3-3 6-5.5 10-8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Traffic & Mobility',
    code: 'TRAF',
    summary: 'Malfunctioning signals, damaged signage, and pedestrian crossing safety.',
    accentBg: 'bg-[#EAECEF]',
    accentText: 'text-[#FAFAFA]',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="7" y="3" width="10" height="18" rx="4" stroke="currentColor" strokeWidth="1.75" />
        <circle cx="12" cy="8" r="1.4" fill="currentColor" />
        <circle cx="12" cy="12" r="1.4" fill="currentColor" fillOpacity="0.45" />
        <circle cx="12" cy="16" r="1.4" fill="#10B981" />
      </svg>
    ),
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#09090B] text-[#FAFAFA]">
      <AboutHeader />

      <main id="main-content" className="flex-1">
        {/* Hero Band */}
        <section
          aria-labelledby="about-heading"
          className="relative overflow-hidden bg-[#09090B] pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
        >
          <div aria-hidden="true" className="cl-hero-grid pointer-events-none absolute inset-0" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/4 h-[26rem] w-[38rem] -translate-x-1/2 rounded-full bg-[#2563EB]/[0.08] blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-12 -right-24 h-[22rem] w-[26rem] rounded-full bg-[#8D7DFF]/[0.1] blur-[100px]"
          />

          <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/18 bg-[#2563EB]/15/80 px-3.5 py-1.5 backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
                  <span className="text-[11px] font-semibold tracking-[0.09em] text-[#93C5FD] uppercase">
                    About CivicLens
                  </span>
                </div>

                <h1
                  id="about-heading"
                  className="mt-6 text-[clamp(2.4rem,4.8vw,3.9rem)] leading-[1.03] font-extrabold tracking-[-0.038em] text-[#FAFAFA]"
                >
                  Clear Civic Reporting &amp;{' '}
                  <span className="bg-gradient-to-r from-[#3B82F6] via-[#6D59F8] to-[#8C7DFF] bg-clip-text text-transparent">
                    Trackable Resolution.
                  </span>
                </h1>

                <p className="mt-6 max-w-[54ch] text-[17px] leading-[1.68] text-[#A1A1AA]">
                  CivicLens connects residents directly with municipal departments so everyday civic
                  issues are documented, prioritized, and tracked transparently from submission to
                  resolution.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3.5">
                  <Link
                    href="/citizen/complaints/new"
                    className="cl-focusable group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 text-[14px] font-semibold text-[#FFFFFF] shadow-[0_1px_2px_rgba(91,69,245,0.25),0_12px_28px_-10px_rgba(91,69,245,0.55)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#3B82F6]"
                  >
                    <span>Report an Issue</span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      className="transition-transform duration-150 group-hover:translate-x-0.5"
                    >
                      <path
                        d="M5 12h14m-6-6 6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                  <Link
                    href="/"
                    className="cl-focusable inline-flex h-12 items-center justify-center rounded-xl border border-white/[0.12] bg-[#141418] px-6 text-[14px] font-semibold text-[#FAFAFA] shadow-[0_1px_2px_rgba(20,23,43,0.04)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#3B82F6]/35 hover:bg-white/[0.05] hover:text-[#93C5FD]"
                  >
                    Back to Home
                  </Link>
                </div>
              </div>

              {/* Architectural visual summary card (no fabricated stats) */}
              <div className="lg:col-span-5">
                <div className="relative rounded-[28px] border border-white/[0.1] bg-[#141418]/90 p-2.5 shadow-[0_28px_64px_-24px_rgba(20,23,43,0.18)] backdrop-blur-xl">
                  <div className="rounded-[20px] border border-white/[0.08] bg-[#09090B] p-6 sm:p-7">
                    <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                      <span className="text-[11px] font-semibold tracking-[0.08em] text-[#A1A1AA] uppercase">
                        Workflow Architecture
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#6EE7B7]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                        Transparent
                      </span>
                    </div>

                    <ol className="mt-5 space-y-4">
                      {[
                        {
                          label: 'Document',
                          detail: 'Location details & private supporting evidence',
                          dot: 'bg-[#2563EB]',
                        },
                        {
                          label: 'Route & Prioritize',
                          detail: 'Assigned to the responsible municipal department',
                          dot: 'bg-[#2563EB]',
                        },
                        {
                          label: 'Track & Resolve',
                          detail: 'Chronological timeline updates until closure',
                          dot: 'bg-[#10B981]',
                        },
                      ].map((item, idx) => (
                        <li key={item.label} className="flex items-start gap-3.5">
                          <div className="mt-1 flex flex-col items-center">
                            <span className={`h-2.5 w-2.5 rounded-full ${item.dot}`} />
                            {idx < 2 ? <span className="mt-1.5 h-8 w-px bg-[#09090B]/12" /> : null}
                          </div>
                          <div>
                            <div className="text-sm font-bold text-[#FAFAFA]">{item.label}</div>
                            <div className="mt-0.5 text-xs leading-relaxed text-[#A1A1AA]">
                              {item.detail}
                            </div>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Process Band — clean hairline-divided editorial grid on pure white */}
        <section
          aria-labelledby="mission-heading"
          className="border-y border-white/[0.08] bg-[#141418] py-20 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-[#3B82F6] uppercase">
                How We Operate
              </p>
              <h2
                id="mission-heading"
                className="mt-3 text-[clamp(1.9rem,3.4vw,2.6rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#FAFAFA]"
              >
                Designed around clarity, ownership, and accountability.
              </h2>
            </div>

            <div className="mt-12 grid divide-y divide-white/[0.08] border-y border-white/[0.08] md:grid-cols-2 md:divide-x">
              {MISSION_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="group p-7 transition-colors duration-200 hover:bg-[#09090B] sm:p-9"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#3B82F6]/14 bg-white/[0.05] text-[#3B82F6] transition-colors duration-200 group-hover:bg-[#2563EB] group-hover:text-[#FFFFFF]">
                      {pillar.icon}
                    </span>
                    <span className="font-mono text-[12px] font-semibold tracking-[0.06em] text-[#71717A] tabular-nums">
                      {pillar.index}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold tracking-[-0.02em] text-[#FAFAFA]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 max-w-[48ch] text-[15px] leading-[1.68] text-[#A1A1AA]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Supported Civic Categories — lavender wash + hairline 3x2 matrix */}
        <section
          aria-labelledby="about-categories-heading"
          className="relative overflow-hidden bg-[#111114] py-20 sm:py-24 lg:py-28"
        >
          <div
            aria-hidden="true"
            className="cl-dot-matrix pointer-events-none absolute inset-0 opacity-45"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 right-0 h-80 w-80 rounded-full bg-[#2563EB]/[0.08] blur-[96px]"
          />

          <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-[#93C5FD] uppercase">
                  Service Coverage
                </p>
                <h2
                  id="about-categories-heading"
                  className="mt-3 text-[clamp(1.9rem,3.4vw,2.6rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#FAFAFA]"
                >
                  Supported Civic Categories
                </h2>
              </div>
              <p className="max-w-md text-[15px] leading-[1.65] text-[#A1A1AA]">
                Six dedicated municipal service areas routed directly to the right department.
              </p>
            </div>

            <div className="mt-12 overflow-hidden rounded-3xl border border-white/[0.1] bg-[#141418]/70 shadow-[0_24px_60px_-28px_rgba(20,23,43,0.16)] backdrop-blur-sm">
              <div className="grid divide-y divide-white/[0.08] sm:grid-cols-2 sm:divide-x lg:grid-cols-3">
                {PUBLIC_DEPARTMENTS.map((dept) => (
                  <div
                    key={dept.name}
                    className="group flex flex-col justify-between p-7 transition-colors duration-200 hover:bg-[#141418] sm:p-8"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`inline-flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${dept.accentBg} ${dept.accentText}`}
                        >
                          {dept.icon}
                        </span>
                        <span className="rounded-full border border-white/[0.08] bg-[#09090B] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.06em] text-[#A1A1AA]">
                          {dept.code}
                        </span>
                      </div>

                      <h3 className="mt-5 text-[17px] font-bold tracking-[-0.015em] text-[#FAFAFA]">
                        {dept.name}
                      </h3>
                      <p className="mt-2 text-[14px] leading-[1.62] text-[#A1A1AA]">
                        {dept.summary}
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className="mt-6 h-[2px] w-8 rounded-full bg-[#2563EB]/20 transition-all duration-300 group-hover:w-14 group-hover:bg-[#2563EB]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Banner */}
        <section aria-labelledby="about-cta-heading" className="bg-[#09090B] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
            <div className="relative overflow-hidden rounded-[32px] bg-[#09090B] px-6 py-14 shadow-[0_32px_72px_-28px_rgba(20,23,43,0.45)] sm:px-12 sm:py-16 lg:flex lg:items-center lg:justify-between lg:gap-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,#000_25%,transparent_100%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -left-12 h-72 w-96 rounded-full bg-[#2563EB]/35 blur-[96px]"
              />

              <div className="relative z-10 max-w-xl">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-[#C4B8FF] uppercase">
                  Take Action
                </p>
                <h2
                  id="about-cta-heading"
                  className="mt-3 text-[clamp(1.85rem,3.4vw,2.6rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#FFFFFF]"
                >
                  Ready to report an issue?
                </h2>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#C5C9DA]">
                  Submit a civic report or sign in to track your existing complaints.
                </p>
              </div>

              <div className="relative z-10 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-0 lg:shrink-0">
                <Link
                  href="/citizen/complaints/new"
                  className="cl-focusable group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-7 text-[14px] font-semibold text-[#FFFFFF] shadow-[0_12px_28px_-10px_rgba(91,69,245,0.65)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#6E5AF8]"
                >
                  <span>Report an Issue</span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                  >
                    <path
                      d="M5 12h14m-6-6 6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
                <Link
                  href="/login"
                  className="cl-focusable inline-flex h-12 items-center justify-center rounded-xl border border-[#FFFFFF]/18 bg-[#141418]/6 px-7 text-[14px] font-semibold text-[#FFFFFF] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#FFFFFF]/35 hover:bg-[#141418]/12"
                >
                  Sign In
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Matching Minimal Footer */}
      <footer className="border-t border-white/[0.08] bg-[#141418]">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-10 lg:py-14">
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
            <div className="max-w-xs">
              <Link href="/" className="cl-focusable inline-flex items-center gap-2.5 rounded-lg">
                <CivicLensMark size={28} />
                <span className="text-[16px] font-bold tracking-[-0.02em] text-[#FAFAFA]">
                  CivicLens
                </span>
              </Link>
              <p className="mt-3 text-[13px] leading-[1.65] text-[#A1A1AA]">
                Smart civic issue reporting and transparent complaint tracking connecting residents
                with municipal departments.
              </p>
            </div>

            <nav aria-label="Footer Navigation" className="grid grid-cols-2 gap-10 sm:gap-16">
              <div>
                <h3 className="text-[11px] font-semibold tracking-[0.1em] text-[#71717A] uppercase">
                  Platform
                </h3>
                <ul className="mt-3.5 space-y-2.5 text-[13px] font-medium text-[#A1A1AA]">
                  <li>
                    <Link
                      href="/#how-it-works"
                      className="cl-focusable rounded transition-colors hover:text-[#3B82F6]"
                    >
                      How it works
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#categories"
                      className="cl-focusable rounded transition-colors hover:text-[#3B82F6]"
                    >
                      Categories
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#features"
                      className="cl-focusable rounded transition-colors hover:text-[#3B82F6]"
                    >
                      Features
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/about"
                      className="cl-focusable rounded font-semibold text-[#3B82F6]"
                    >
                      About Us
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-[11px] font-semibold tracking-[0.1em] text-[#71717A] uppercase">
                  Account
                </h3>
                <ul className="mt-3.5 space-y-2.5 text-[13px] font-medium text-[#A1A1AA]">
                  <li>
                    <Link
                      href="/citizen/complaints/new"
                      className="cl-focusable rounded transition-colors hover:text-[#3B82F6]"
                    >
                      Report an Issue
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/login"
                      className="cl-focusable rounded transition-colors hover:text-[#3B82F6]"
                    >
                      Sign In
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/register"
                      className="cl-focusable rounded transition-colors hover:text-[#3B82F6]"
                    >
                      Register
                    </Link>
                  </li>
                </ul>
              </div>
            </nav>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/[0.08] pt-6 text-[12px] text-[#71717A] sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
              <span>CivicLens — Smart Civic Issue Reporting</span>
            </div>
            <span>Designed for cleaner, safer, better-connected communities.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
