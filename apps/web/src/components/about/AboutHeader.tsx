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
      {/* Mobile Navigation (< md) — reuses unmodified shared StaggeredMenu via landing wrapper */}
      <div className="cl-landing-mobile-nav sticky top-0 z-40 md:hidden">
        <StaggeredMenu
          position="right"
          colors={['#5B45F5', '#8C7DFF', '#14172B']}
          accentColor="#5B45F5"
          brandTag="CL"
          brandTitle="CivicLens"
          menuButtonColor="#14172B"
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

      {/* Desktop Navigation (>= md) */}
      <header
        className={`sticky top-0 z-40 hidden transition-all duration-200 md:block ${
          scrolled
            ? 'border-b border-[#14172B]/8 bg-[#FFFFFF]/85 shadow-[0_8px_30px_-20px_rgba(20,23,43,0.18)] backdrop-blur-xl'
            : 'border-b border-transparent bg-[#F8F9FC]/70 backdrop-blur-md'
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
            <span className="text-[17px] font-bold tracking-[-0.02em] text-[#14172B]">
              CivicLens
            </span>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="flex items-center gap-1 rounded-full border border-[#14172B]/6 bg-[#FFFFFF]/75 p-1 shadow-[0_1px_2px_rgba(20,23,43,0.03)]"
          >
            {DESKTOP_SECTION_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="cl-focusable rounded-full px-3.5 py-1.5 text-[13px] font-medium text-[#5B6178] transition-colors duration-150 hover:bg-[#F4F2FF] hover:text-[#14172B]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/about"
              aria-current="page"
              className="cl-focusable rounded-full bg-[#EEEBFF] px-3.5 py-1.5 text-[13px] font-semibold text-[#4C36E0] transition-colors duration-150"
            >
              About Us
            </Link>
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <Link
              href="/login"
              className="cl-focusable inline-flex h-10 items-center rounded-xl px-4 text-[13px] font-semibold text-[#14172B] transition-colors duration-150 hover:bg-[#EEEBFF] hover:text-[#5B45F5]"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="cl-focusable inline-flex h-10 items-center rounded-xl bg-[#14172B] px-4 text-[13px] font-semibold text-[#FFFFFF] shadow-[0_1px_2px_rgba(20,23,43,0.12),0_6px_16px_-8px_rgba(20,23,43,0.4)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#5B45F5]"
            >
              Register
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}

