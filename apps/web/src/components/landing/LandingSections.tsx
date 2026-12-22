'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import Link from 'next/link';
import { DEPARTMENT_SEED_DATA } from '@civiclens/business-logic';
import type { DepartmentSlug } from '@civiclens/types';

function RevealOnScroll({
  children,
  delayMs = 0,
  className = '',
}: {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      el.dataset.visible = 'true';
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.dataset.visible = 'true';
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -36px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-visible="false"
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`cl-reveal ${className}`}
    >
      {children}
    </div>
  );
}

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Report the issue clearly',
    description:
      'Describe the problem, attach supporting photos or documents, and pinpoint the exact street or landmark.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="9.5" r="2.2" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    step: '02',
    title: 'Routed to the right team',
    description:
      'Each submission receives a unique reference ID and is directed to the responsible municipal department for review and prioritization.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 6h10M4 12h16M4 18h7"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="18" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="15.5" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    step: '03',
    title: 'Track every status update',
    description:
      'Follow chronological progress from initial report through active field work until the issue is marked resolved.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3 5 6v6c0 4.5 3.1 7.8 7 9 3.9-1.2 7-4.5 7-9V6l-7-3Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="m9 12.2 2 2 4-4.2"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
] as const;

const DEPARTMENT_ICONS: Record<DepartmentSlug, ReactNode> = {
  roads: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 19 9 5M19 19 15 5M12 7v3m0 4v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  water: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3s6 6.8 6 11a6 6 0 1 1-12 0c0-4.2 6-11 6-11Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  ),
  electricity: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M13 3 6 14h5l-1 7 8-11h-5l0-7Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  ),
  waste: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  traffic: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="8" y="3" width="8" height="18" rx="3" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="8" r="1.3" fill="currentColor" />
      <circle cx="12" cy="12" r="1.3" fill="currentColor" />
      <circle cx="12" cy="16" r="1.3" fill="currentColor" />
    </svg>
  ),
  environment: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 20v-7m0 0c-3.5 0-6-2.5-6-6 3.5 0 6 2.5 6 6Zm0 0c0-3.5 2.5-6 6-6 0 3.5-2.5 6-6 6Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

const PLATFORM_FEATURES = [
  {
    title: 'Issue Reporting',
    description:
      'Guided complaint submission with street location, department selection, and evidence uploads.',
  },
  {
    title: 'Complaint Tracking',
    description:
      'Real-time status history and chronological notifications from submission to final closure.',
  },
  {
    title: 'AI-Assisted Prioritization',
    description:
      'Automated classification and severity recommendations reviewed by municipal staff before action.',
  },
  {
    title: 'Department Coordination',
    description:
      'Role-based queues and SLA tracking keep field officers and administrators aligned.',
  },
] as const;

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="border-b border-[#D5D7E6]/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <RevealOnScroll>
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-[#E8EDFF] px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#00228A] uppercase">
              How CivicLens Works
            </span>
            <h2
              id="how-it-works-heading"
              className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-[#191B25] sm:text-4xl"
            >
              From neighborhood report to verified resolution.
            </h2>
            <p className="mt-3 text-[16px] leading-[1.65] text-[#434657]">
              Three structured steps keep citizens informed and municipal departments accountable.
            </p>
          </div>
        </RevealOnScroll>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((item, idx) => (
            <RevealOnScroll key={item.step} delayMs={idx * 75}>
              <article className="liquid-glass-strong flex h-full flex-col justify-between rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#E8EDFF] text-[#0047FF]">
                      {item.icon}
                    </span>
                    <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#747688]">
                      STEP {item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold tracking-[-0.02em] text-[#191B25]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.65] text-[#434657]">{item.description}</p>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CategoriesSection() {
  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="border-b border-[#D5D7E6]/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <RevealOnScroll>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full bg-[#E8EDFF] px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#00228A] uppercase">
                Civic Issue Categories
              </span>
              <h2
                id="categories-heading"
                className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-[#191B25] sm:text-4xl"
              >
                Six dedicated municipal departments.
              </h2>
            </div>
            <Link
              href="/citizen/complaints/new"
              className="cl-focusable inline-flex items-center gap-1.5 rounded-full border border-[#D5D7E6] bg-white/80 px-4 py-2 text-sm font-semibold text-[#191B25] transition-colors hover:border-[#0047FF]/40 hover:text-[#0047FF]"
            >
              <span>Submit a report</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </RevealOnScroll>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DEPARTMENT_SEED_DATA.map((dept, idx) => (
            <RevealOnScroll key={dept.slug} delayMs={(idx % 3) * 65}>
              <article className="liquid-glass h-full rounded-2xl p-6 transition-all duration-200 hover:bg-white/75">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#E8EDFF] text-[#0047FF]">
                    {DEPARTMENT_ICONS[dept.slug]}
                  </span>
                  <span className="rounded-full border border-[#D5D7E6] bg-white/75 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#434657]">
                    SLA {dept.slaTargetHours}h
                  </span>
                </div>
                <h3 className="mt-4 font-display text-base font-bold tracking-[-0.02em] text-[#191B25]">
                  {dept.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#434657]">{dept.description}</p>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeaturesSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="border-b border-[#D5D7E6]/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <RevealOnScroll>
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-[#E8EDFF] px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#00228A] uppercase">
              Platform Features
            </span>
            <h2
              id="features-heading"
              className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-[#191B25] sm:text-4xl"
            >
              Built for civic transparency from intake to closure.
            </h2>
          </div>
        </RevealOnScroll>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PLATFORM_FEATURES.map((feature, idx) => (
            <RevealOnScroll key={feature.title} delayMs={idx * 65}>
              <article className="liquid-glass-strong flex h-full flex-col justify-between rounded-2xl p-6">
                <div>
                  <span className="font-mono text-[11px] font-semibold tracking-[0.1em] text-[#0047FF]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-display text-base font-bold tracking-[-0.02em] text-[#191B25]">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#434657]">
                    {feature.description}
                  </p>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCtaSection() {
  return (
    <section aria-labelledby="final-cta-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <RevealOnScroll>
          <div className="liquid-glass-dark relative overflow-hidden rounded-[28px] px-6 py-12 text-white sm:px-12 sm:py-16">
            <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center rounded-full bg-[#EFFF00] px-3 py-1 font-mono text-[11px] font-bold tracking-[0.06em] text-[#191B25] uppercase">
                  Ready to Report
                </span>
                <h2
                  id="final-cta-heading"
                  className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl"
                >
                  Spot an issue in your neighborhood? File it in under a minute.
                </h2>
                <p className="mt-3 text-base leading-relaxed text-white/80">
                  Create a citizen account or sign in to submit reports, upload evidence, and
                  follow live department updates.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
                <Link
                  href="/citizen/complaints/new"
                  className="cl-focusable inline-flex min-h-12 items-center justify-center rounded-full bg-[#EFFF00] px-6 py-3 text-sm font-bold text-[#191B25] transition-transform hover:scale-[1.02]"
                >
                  Report an Issue
                </Link>
                <Link
                  href="/register"
                  className="cl-focusable inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  Create Citizen Account
                </Link>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
