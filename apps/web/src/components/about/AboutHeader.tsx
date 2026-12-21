'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { StaggeredMenu } from '@/components/StaggeredMenu';
import { CivicLensMark } from '@/components/landing/CivicLensMark';

const DESKTOP_SECTION_LINKS = [
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Categories', href: '/#categories' },
  { label: 'Features', href: '/#features' },
] as const;

export function AboutHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      <div className="cl-landing-mobile-nav sticky top-0 z-40 md:hidden">
        <StaggeredMenu
          position="right"
          colors={['#2563EB', '#3B82F6', '#09090B']}
          accentColor="#2563EB"
          brandTag="CL"
          brandTitle="CivicLens"
          menuButtonColor="#FAFAFA"
          openMenuButtonColor="#FFFFFF"
          displaySocials={false}
          displayItemNumbering={false}
          items={[
            { label: 'Home', ariaLabel: 'CivicLens home', link: '/' },
            { label: 'How it works', ariaLabel: 'How CivicLens works', link: '/#how-it-works' },
            { label: 'Categories', ariaLabel: 'Civic issue categories', link: '/#categories' },
            { label: 'Features', ariaLabel: 'Platform features', link: '/#features' },
            { label: 'About Us', ariaLabel: 'About CivicLens', link: '/about', active: true },
            { label: 'Sign In', ariaLabel: 'Sign in to CivicLens', link: '/login' },
            { label: 'Register', ariaLabel: 'Register a citizen account', link: '/register' },
          ]}
        />
      </div>

      <header
        className={`sticky top-0 z-40 hidden transition-all duration-200 md:block ${
          scrolled
            ? 'border-b border-white/[0.08] bg-[#09090B]/90 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl'
            : 'border-b border-white/[0.05] bg-[#09090B]/70 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-6 lg:px-10">
          <Link
            href="/"
            className="cl-focusable group flex shrink-0 items-center gap-2.5 rounded-xl py-1 pr-2"
          >
            <CivicLensMark
              size={32}
              className="transition-transform duration-200 group-hover:scale-[1.04]"
            />
            <span className="font-display text-[17px] font-bold tracking-[-0.02em] text-[#FAFAFA]">
              CivicLens
            </span>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="flex items-center gap-1 rounded-full border border-white/[0.08] bg-[#111114]/90 p-1"
          >
            {DESKTOP_SECTION_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="cl-focusable rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.04em] text-[#A1A1AA] transition-colors duration-150 hover:bg-white/[0.06] hover:text-[#FAFAFA]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/about"
              aria-current="page"
              className="cl-focusable rounded-full bg-white/[0.1] px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.04em] text-[#FAFAFA] transition-colors duration-150"
            >
              About Us
            </Link>
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <Link
              href="/login"
              className="cl-focusable inline-flex h-10 items-center rounded-xl border border-white/[0.1] bg-[#141418] px-4 text-[13px] font-semibold text-[#FAFAFA] transition-colors duration-150 hover:border-white/30 hover:bg-[#1C1C22]"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="cl-focusable inline-flex h-10 items-center rounded-xl bg-[#FFFFFF] px-4 text-[13px] font-semibold text-[#09090B] shadow-[0_0_20px_rgba(255,255,255,0.14)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#E4E4E7]"
            >
              Register
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
