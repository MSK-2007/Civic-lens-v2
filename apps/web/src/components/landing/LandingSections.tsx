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
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="m8.5 12.2 2.4 2.4 4.8-5.1"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
] as const;

const CATEGORY_META: Record<
  DepartmentSlug,
  { shortLabel: string; icon: ReactNode; accentText: string; accentBg: string }
> = {
  roads: {
    shortLabel: 'Roads',
    accentText: 'text-[#3B82F6]',
    accentBg: 'bg-[#2563EB]/15',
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
  waste: {
    shortLabel: 'Waste',
    accentText: 'text-[#93C5FD]',
    accentBg: 'bg-[#2563EB]/15',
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
  water: {
    shortLabel: 'Water',
    accentText: 'text-[#93C5FD]',
    accentBg: 'bg-[#2563EB]/15',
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
  electricity: {
    shortLabel: 'Electricity',
    accentText: 'text-[#3B82F6]',
    accentBg: 'bg-[#2563EB]/15',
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
  environment: {
    shortLabel: 'Environment',
    accentText: 'text-[#6EE7B7]',
    accentBg: 'bg-[#10B981]/15',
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
  traffic: {
    shortLabel: 'Traffic',
    accentText: 'text-[#FAFAFA]',
    accentBg: 'bg-[#EAECEF]',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="7" y="3" width="10" height="18" rx="4" stroke="currentColor" strokeWidth="1.75" />
        <circle cx="12" cy="8" r="1.4" fill="currentColor" />
        <circle cx="12" cy="12" r="1.4" fill="currentColor" fillOpacity="0.45" />
        <circle cx="12" cy="16" r="1.4" fill="#10B981" />
      </svg>
    ),
  },
};

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative border-y border-white/[0.08] bg-[#141418] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <RevealOnScroll className="max-w-2xl">
          <p className="text-[11px] font-semibold tracking-[0.12em] text-[#3B82F6] uppercase">
            How CivicLens Works
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-3 text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#FAFAFA]"
          >
            From street-level report to clear resolution.
          </h2>
          <p className="mt-4 text-[16px] leading-[1.65] text-[#A1A1AA]">
            A transparent three-step workflow designed so residents always know where their
            complaint stands.
          </p>
        </RevealOnScroll>

        {/* Connected horizontal editorial timeline — no repetitive white cards */}
        <div className="relative mt-14 lg:mt-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-7 right-12 left-12 hidden h-px bg-gradient-to-r from-[#3B82F6]/40 via-[#8C7DFF]/40 to-[#10B981]/45 lg:block"
          />

          <ol className="grid gap-10 lg:grid-cols-3 lg:gap-12">
            {HOW_IT_WORKS_STEPS.map((item, idx) => (
              <li key={item.step}>
                <RevealOnScroll delayMs={idx * 90} className="group flex flex-col">
                  <div className="relative flex items-center gap-4">
                    <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#3B82F6]/15 bg-white/[0.05] text-[#3B82F6] shadow-[0_8px_20px_-12px_rgba(91,69,245,0.4)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:bg-[#2563EB] group-hover:text-[#FFFFFF]">
                      {item.icon}
                    </span>
                    <span className="font-mono text-[13px] font-semibold tracking-[0.06em] text-[#71717A] tabular-nums">
                      STEP {item.step}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold tracking-[-0.02em] text-[#FAFAFA]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 max-w-[36ch] text-[15px] leading-[1.65] text-[#A1A1AA]">
                    {item.description}
                  </p>
                </RevealOnScroll>
              </li>
            ))}
          </ol>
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
      className="relative overflow-hidden bg-[#111114] py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle architectural dot backdrop */}
      <div
        aria-hidden="true"
        className="cl-dot-matrix pointer-events-none absolute inset-0 opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-[#2563EB]/[0.08] blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <RevealOnScroll className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.12em] text-[#93C5FD] uppercase">
              Civic Issue Categories
            </p>
            <h2
              id="categories-heading"
              className="mt-3 text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#FAFAFA]"
            >
              Six dedicated municipal departments.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-[1.65] text-[#A1A1AA]">
            Every report is categorized and routed straight to the specialist team equipped to
            respond.
          </p>
        </RevealOnScroll>

        {/* Sleek hairline-divided 3x2 matrix grid instead of boxed cards */}
        <RevealOnScroll delayMs={80} className="mt-12 lg:mt-14">
          <div className="overflow-hidden rounded-3xl border border-white/[0.1] bg-[#141418]/70 shadow-[0_24px_60px_-28px_rgba(20,23,43,0.16)] backdrop-blur-sm">
            <div className="grid divide-y divide-white/[0.08] sm:grid-cols-2 sm:divide-x lg:grid-cols-3">
              {DEPARTMENT_SEED_DATA.map((dept) => {
                const meta = CATEGORY_META[dept.slug];
                return (
                  <div
                    key={dept.id}
                    className="group relative flex flex-col justify-between p-7 transition-colors duration-200 hover:bg-[#141418] sm:p-8"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`inline-flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${meta.accentBg} ${meta.accentText}`}
                        >
                          {meta.icon}
                        </span>
                        <span className="rounded-full border border-white/[0.08] bg-[#09090B] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.06em] text-[#A1A1AA]">
                          {dept.code}
                        </span>
                      </div>

                      <h3 className="mt-5 text-[18px] font-bold tracking-[-0.015em] text-[#FAFAFA]">
                        {meta.shortLabel}
                      </h3>
                      <p className="mt-0.5 text-[12px] font-semibold text-[#3B82F6]">
                        {dept.name}
                      </p>
                      <p className="mt-3 text-[14px] leading-[1.6] text-[#A1A1AA]">
                        {dept.description}
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className="mt-6 h-[2px] w-8 rounded-full bg-[#2563EB]/20 transition-all duration-300 group-hover:w-14 group-hover:bg-[#2563EB]"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

export function FeaturesSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="relative bg-[#09090B] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <RevealOnScroll className="max-w-2xl">
          <p className="text-[11px] font-semibold tracking-[0.12em] text-[#3B82F6] uppercase">
            Platform Features
          </p>
          <h2
            id="features-heading"
            className="mt-3 text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#FAFAFA]"
          >
            Built for clarity on both sides of the desk.
          </h2>
          <p className="mt-4 text-[16px] leading-[1.65] text-[#A1A1AA]">
            Thoughtful workflows for residents submitting evidence and municipal teams coordinating
            resolution.
          </p>
        </RevealOnScroll>

        {/* Asymmetric bento layout with varied surface treatments */}
        <div className="mt-12 grid gap-5 lg:mt-14 lg:grid-cols-12">
          {/* Feature 1: Issue Reporting (wide light card) */}
          <RevealOnScroll className="lg:col-span-7">
            <div className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.08] bg-[#141418] p-7 shadow-[0_12px_36px_-20px_rgba(20,23,43,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_24px_48px_-22px_rgba(91,69,245,0.16)] sm:p-9">
              <div>
                <span className="inline-flex rounded-full bg-[#2563EB]/15 px-3 py-1 text-[11px] font-semibold text-[#93C5FD]">
                  Issue Reporting
                </span>
                <h3 className="mt-4 text-2xl font-bold tracking-[-0.025em] text-[#FAFAFA]">
                  Capture every detail in one guided submission
                </h3>
                <p className="mt-2.5 max-w-[48ch] text-[15px] leading-[1.65] text-[#A1A1AA]">
                  Share clear descriptions, location context, and private photo or PDF evidence
                  stored securely for you and the assigned team.
                </p>
              </div>

              {/* Minimal illustrative intake preview */}
              <div
                aria-hidden="true"
                className="mt-8 rounded-2xl border border-white/[0.08] bg-[#09090B] p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#09090B]/6 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
                    <span className="text-xs font-semibold text-[#FAFAFA]">New Civic Report</span>
                  </div>
                  <span className="rounded-full bg-[#141418] px-2.5 py-0.5 text-[10px] font-semibold text-[#A1A1AA] shadow-xs">
                    Private evidence
                  </span>
                </div>
                <div className="mt-3.5 grid gap-2.5 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#09090B]/6 bg-[#141418] px-3 py-2.5">
                    <div className="text-[10px] font-medium text-[#71717A]">Category</div>
                    <div className="mt-0.5 text-xs font-semibold text-[#FAFAFA]">
                      Roads &amp; Curbs
                    </div>
                  </div>
                  <div className="rounded-xl border border-[#09090B]/6 bg-[#141418] px-3 py-2.5">
                    <div className="text-[10px] font-medium text-[#71717A]">Location</div>
                    <div className="mt-0.5 text-xs font-semibold text-[#FAFAFA]">
                      Pin &amp; landmark
                    </div>
                  </div>
                  <div className="rounded-xl border border-dashed border-[#3B82F6]/35 bg-white/[0.05] px-3 py-2.5">
                    <div className="text-[10px] font-medium text-[#3B82F6]">Attachment</div>
                    <div className="mt-0.5 text-xs font-semibold text-[#93C5FD]">Photo / PDF</div>
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Feature 2: Complaint Tracking (lavender gradient surface) */}
          <RevealOnScroll delayMs={80} className="lg:col-span-5">
            <div className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#3B82F6]/14 bg-gradient-to-br from-[#F4F2FF] via-[#EEEBFF] to-[#E6E2FF] p-7 shadow-[0_12px_36px_-20px_rgba(91,69,245,0.2)] transition-all duration-200 hover:-translate-y-0.5 sm:p-9">
              <div>
                <span className="inline-flex rounded-full bg-[#141418]/85 px-3 py-1 text-[11px] font-semibold text-[#93C5FD]">
                  Complaint Tracking
                </span>
                <h3 className="mt-4 text-2xl font-bold tracking-[-0.025em] text-[#FAFAFA]">
                  Follow every step without guesswork
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-[#4E5369]">
                  A clear chronological timeline and notifications keep residents informed at every
                  milestone.
                </p>
              </div>

              <div aria-hidden="true" className="mt-8 space-y-3 rounded-2xl bg-[#141418]/85 p-4 backdrop-blur">
                {[
                  { label: 'Reported', note: 'Reference ID issued', dot: 'bg-[#2563EB]' },
                  { label: 'In Progress', note: 'Assigned to department', dot: 'bg-[#2563EB]' },
                  { label: 'Resolved', note: 'Status confirmed', dot: 'bg-[#10B981]' },
                ].map((stage, i) => (
                  <div key={stage.label} className="flex items-center gap-3">
                    <div className="relative flex flex-col items-center">
                      <span className={`h-2.5 w-2.5 rounded-full ${stage.dot}`} />
                      {i < 2 ? <span className="mt-1 h-4 w-px bg-[#09090B]/12" /> : null}
                    </div>
                    <div className="flex flex-1 items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#FAFAFA]">{stage.label}</span>
                      <span className="text-[11px] text-[#A1A1AA]">{stage.note}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>

          {/* Feature 3: AI-Assisted Prioritization (deep midnight surface) */}
          <RevealOnScroll delayMs={110} className="lg:col-span-5">
            <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#09090B] bg-[#09090B] p-7 text-[#FFFFFF] shadow-[0_24px_56px_-22px_rgba(20,23,43,0.45)] transition-all duration-200 hover:-translate-y-0.5 sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#2563EB]/30 blur-3xl"
              />
              <div className="relative">
                <span className="inline-flex rounded-full border border-[#FFFFFF]/15 bg-[#141418]/10 px-3 py-1 text-[11px] font-semibold text-[#DDD6FE]">
                  AI-Assisted Prioritization
                </span>
                <h3 className="mt-4 text-2xl font-bold tracking-[-0.025em] text-[#FFFFFF]">
                  Surface urgent hazards and related reports faster
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-[#C5C9DA]">
                  Intelligent triage helps staff classify categories, detect possible duplicates,
                  and prioritize safety risks — with human review in control.
                </p>
              </div>

              <div aria-hidden="true" className="relative mt-8 flex flex-wrap gap-2">
                {['Category suggestion', 'Urgency review', 'Duplicate check', 'Human-verified'].map(
                  (chip, idx) => (
                    <span
                      key={chip}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium ${
                        idx === 3
                          ? 'border-[#10B981]/40 bg-[#10B981]/15 text-[#9DF2D3]'
                          : 'border-[#FFFFFF]/12 bg-[#141418]/8 text-[#E4E7F1]'
                      }`}
                    >
                      {idx === 3 ? (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                      ) : null}
                      {chip}
                    </span>
                  ),
                )}
              </div>
            </div>
          </RevealOnScroll>

          {/* Feature 4: Department Coordination (wide clean surface) */}
          <RevealOnScroll delayMs={150} className="lg:col-span-7">
            <div className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.08] bg-[#141418] p-7 shadow-[0_12px_36px_-20px_rgba(20,23,43,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_24px_48px_-22px_rgba(91,69,245,0.16)] sm:p-9">
              <div>
                <span className="inline-flex rounded-full bg-[#10B981]/15 px-3 py-1 text-[11px] font-semibold text-[#6EE7B7]">
                  Department Coordination
                </span>
                <h3 className="mt-4 text-2xl font-bold tracking-[-0.025em] text-[#FAFAFA]">
                  One coordinated queue across all six city teams
                </h3>
                <p className="mt-2.5 max-w-[50ch] text-[15px] leading-[1.65] text-[#A1A1AA]">
                  Role-scoped workspaces, SLA visibility, and clean officer handoffs keep
                  municipal departments aligned without scattered spreadsheets or emails.
                </p>
              </div>

              <div aria-hidden="true" className="mt-8 grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                {DEPARTMENT_SEED_DATA.map((dept) => (
                  <div
                    key={dept.id}
                    className="flex flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-[#09090B] px-2 py-3.5 transition-colors duration-200 group-hover:border-[#3B82F6]/20 group-hover:bg-white/[0.05]/60"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                    <span className="mt-2 font-mono text-[11px] font-bold tracking-[0.04em] text-[#FAFAFA]">
                      {dept.code}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}

export function FinalCtaSection() {
  return (
    <section aria-labelledby="final-cta-heading" className="bg-[#09090B] pb-20 sm:pb-24 lg:pb-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <RevealOnScroll>
          <div className="relative overflow-hidden rounded-[32px] bg-[#09090B] px-6 py-14 text-center shadow-[0_32px_72px_-28px_rgba(20,23,43,0.45)] sm:px-12 sm:py-20">
            {/* Subtle grid & radial indigo aura */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_25%,transparent_100%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-[#2563EB]/35 blur-[96px]"
            />

            <div className="relative z-10 mx-auto max-w-2xl">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-[#C4B8FF] uppercase">
                Get Started
              </p>
              <h2
                id="final-cta-heading"
                className="mt-4 text-[clamp(2rem,4vw,3.1rem)] leading-[1.06] font-extrabold tracking-[-0.03em] text-[#FFFFFF]"
              >
                Help keep your neighborhood moving forward.
              </h2>
              <p className="mx-auto mt-4 max-w-[46ch] text-[16px] leading-[1.65] text-[#C5C9DA]">
                Report a civic issue in minutes or sign in to follow updates on reports you have
                already submitted.
              </p>

              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:items-center sm:gap-3.5">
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
        </RevealOnScroll>
      </div>
    </section>
  );
}
