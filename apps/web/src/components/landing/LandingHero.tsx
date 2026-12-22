'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { LineWaves } from './LineWaves';
import { LandingHeroVisual } from './LandingHeroVisual';

const HEADLINE_LINES = [
  ['Your', 'City.'],
  ['Your', 'Voice.'],
  ['Your', 'Impact.'],
] as const;

export function LandingHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const eyebrowRef = useRef<HTMLDivElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const descRef = useRef<HTMLParagraphElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const visualRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const scopeEl = sectionRef.current;
    if (!scopeEl || typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const words = wordRefs.current.filter((el): el is HTMLSpanElement => el !== null);
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        if (eyebrowRef.current) {
          tl.fromTo(
            eyebrowRef.current,
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.45 },
            0,
          );
        }

        if (words.length > 0) {
          tl.fromTo(
            words,
            { yPercent: 108, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.62, stagger: 0.065 },
            0.06,
          );
        }

        if (descRef.current) {
          tl.fromTo(
            descRef.current,
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5 },
            0.34,
          );
        }

        if (ctaRef.current) {
          tl.fromTo(
            ctaRef.current,
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.48 },
            0.44,
          );
        }

        if (visualRef.current) {
          tl.fromTo(
            visualRef.current,
            { y: 20, scale: 0.975, opacity: 0 },
            { y: 0, scale: 1, opacity: 1, duration: 0.72, ease: 'power3.out' },
            0.16,
          );
        }
      });
    }, scopeEl);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  let wordIndex = 0;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-headline"
      className="relative overflow-hidden border-b border-[#D5D7E6]/60 pt-10 pb-20 text-[#191B25] sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      {/* Subtle WebGL2 LineWaves ambient backdrop with graceful CSS fallback */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <LineWaves brightness={0.22} color1="#0047ff" color2="#efff00" color3="#8da5ff" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 85% 68% at 50% 42%, transparent 32%, rgba(244, 246, 252, 0.85) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div
              ref={eyebrowRef}
              className="liquid-glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.06em] text-[#00228A]"
            >
              <span
                className="h-2 w-2 rounded-full bg-[#0047FF] shadow-[0_0_8px_rgba(0,71,255,0.55)]"
                aria-hidden="true"
              />
              <span>SMARTER CITIES. BETTER COMMUNITIES.</span>
            </div>

            <h1
              id="hero-headline"
              className="cl-display mt-5 font-display text-[clamp(2.45rem,5.2vw,4.25rem)] leading-[1.03] font-bold tracking-[-0.03em] text-[#191B25]"
            >
              {HEADLINE_LINES.map((line, lineIdx) => (
                <span key={lineIdx} className="block overflow-hidden pb-[0.04em]">
                  {line.map((word, wIdx) => {
                    const currentIdx = wordIndex++;
                    const isAccentLine = lineIdx === 2;
                    return (
                      <span
                        key={word}
                        ref={(el) => {
                          wordRefs.current[currentIdx] = el;
                        }}
                        className={`inline-block ${wIdx < line.length - 1 ? 'mr-[0.22em]' : ''} ${
                          isAccentLine ? 'text-[#0047FF]' : 'text-[#191B25]'
                        }`}
                      >
                        {word}
                      </span>
                    );
                  })}
                </span>
              ))}
            </h1>

            <p
              ref={descRef}
              className="mt-5 max-w-xl text-[16px] leading-[1.7] text-[#434657] sm:text-[17px]"
            >
              A smarter way to report civic issues, track their progress and help build cleaner,
              safer and better-connected communities.
            </p>

            <div ref={ctaRef} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/citizen/complaints/new"
                className="cl-focusable inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#0047FF] px-6 py-3 text-[15px] font-semibold text-[#FFFFFF] shadow-[0_12px_28px_-8px_rgba(0,71,255,0.5)] transition-all duration-150 hover:bg-[#0035C5]"
              >
                <span>Report an Issue</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M3.5 8h9m0 0L8.75 4.25M12.5 8l-3.75 3.75"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>

              <Link
                href="#how-it-works"
                className="cl-focusable liquid-glass inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-[15px] font-semibold text-[#191B25] transition-all duration-150 hover:bg-white/85"
              >
                Explore CivicLens
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#D5D7E6]/70 pt-5 font-mono text-[11px] font-medium text-[#434657]">
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" aria-hidden="true" />
                Live Status Tracking
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0047FF]" aria-hidden="true" />
                Direct Department Routing
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" aria-hidden="true" />
                Verified Resolution Timeline
              </span>
            </div>
          </div>

          <div ref={visualRef} className="lg:col-span-6">
            <LandingHeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
