'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { GradientASCII } from './GradientASCII';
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

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-headline"
      className="relative overflow-hidden bg-[#10142B] pt-10 pb-20 text-[#FFFFFF] sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      {/* Immersive WebGL2 GradientASCII hero backdrop with graceful CSS fallback */}
      <div aria-hidden="true" className="absolute inset-0">
        <GradientASCII
          shape="horizon"
          cellSize={18}
          density={0.8}
          glow={0.3}
          flow={0.5}
          speed={0.5}
          mouseInteraction
          clickEffect="wave"
          colors={['#10142B', '#7657FF', '#38BDF8', '#D9D5FF', '#FFFFFF']}
        />
      </div>

      {/* Subtle architectural corner ticks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-8 hidden h-3 w-3 border-t border-l border-[#D9D5FF]/30 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-8 hidden h-3 w-3 border-t border-r border-[#D9D5FF]/30 lg:block"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* Left editorial column */}
          <div className="lg:col-span-5">
            <div
              ref={eyebrowRef}
              className="inline-flex items-center gap-2 rounded-full border border-[#D9D5FF]/25 bg-[#10142B]/65 px-3.5 py-1.5 shadow-[0_4px_20px_rgba(16,20,43,0.35)] backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.09em] text-[#D9D5FF] uppercase">
                SMARTER CITIES. BETTER COMMUNITIES.
              </span>
            </div>

            <h1
              id="hero-headline"
              className="mt-6 text-[clamp(2.85rem,5.6vw,4.6rem)] leading-[0.99] font-extrabold tracking-[-0.04em] text-[#FFFFFF]"
            >
              {HEADLINE_LINES.map((line, lineIdx) => (
                <span key={lineIdx} className="block overflow-hidden pb-1">
                  {line.map((word, idx) => {
                    const currentRefIdx = lineIdx * 2 + idx;
                    const isAccentLine = lineIdx === 2;
                    return (
                      <span
                        key={`${lineIdx}-${idx}`}
                        ref={(el) => {
                          wordRefs.current[currentRefIdx] = el;
                        }}
                        className={`inline-block ${idx > 0 ? 'ml-[0.22em]' : ''} ${
                          isAccentLine
                            ? 'bg-gradient-to-r from-[#D9D5FF] via-[#7657FF] to-[#38BDF8] bg-clip-text text-transparent'
                            : ''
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
              className="mt-6 max-w-[44ch] text-[17px] leading-[1.65] font-normal text-[#D9D5FF]"
            >
              A smarter way to report civic issues, track their progress and help build cleaner,
              safer and better-connected communities.
            </p>

            <div
              ref={ctaRef}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3.5"
            >
              <Link
                href="/citizen/complaints/new"
                className="cl-focusable group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#7657FF] px-6 text-[14px] font-semibold text-[#FFFFFF] shadow-[0_1px_2px_rgba(16,20,43,0.4),0_14px_30px_-10px_rgba(118,87,255,0.65)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#5B45F5] active:translate-y-0"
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
                href="/about"
                className="cl-focusable inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#D9D5FF]/30 bg-[#10142B]/55 px-6 text-[14px] font-semibold text-[#FFFFFF] backdrop-blur-md transition-all duration-150 hover:-translate-y-0.5 hover:border-[#38BDF8]/60 hover:bg-[#7657FF]/25 active:translate-y-0"
              >
                <span>Explore CivicLens</span>
              </Link>
            </div>
          </div>

          {/* Right centerpiece city map column */}
          <div ref={visualRef} className="lg:col-span-7">
            <LandingHeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
