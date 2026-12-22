'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CivicLensMark } from './CivicLensMark';

export interface CardNavProps {
  activePath?: '/' | '/about' | '/login' | '/register';
}

const NAV_CARDS = [
  {
    label: 'Explore',
    bgClass: 'bg-[#0047FF] text-white',
    linkClass: 'text-white/90 hover:text-white',
    links: [
      { label: 'How it works', href: '/#how-it-works' },
      { label: 'Categories', href: '/#categories' },
      { label: 'Features', href: '/#features' },
      { label: 'About Us', href: '/about' },
    ],
  },
  {
    label: 'Citizen Services',
    bgClass: 'bg-[#0B1228] text-white',
    linkClass: 'text-white/90 hover:text-white',
    links: [
      { label: 'Report an Issue', href: '/citizen/complaints/new' },
      { label: 'Issue Tracker', href: '/citizen/complaints' },
      { label: 'Citizen Portal', href: '/citizen' },
    ],
  },
  {
    label: 'Account',
    bgClass: 'bg-[#EFFF00] text-[#191B25]',
    linkClass: 'text-[#191B25]/85 hover:text-[#191B25]',
    links: [
      { label: 'Sign In', href: '/login' },
      { label: 'Register', href: '/register' },
    ],
  },
] as const;

export function CardNav({ activePath = '/' }: CardNavProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="card-nav-container">
      <nav
        aria-label="Primary Navigation"
        className={`card-nav ${isOpen ? 'open' : ''}`}
        style={{ height: isOpen ? 'auto' : '60px' }}
      >
        <div className="card-nav-top">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`hamburger-menu cl-focusable ${isOpen ? 'open' : ''}`}
            >
              <span className="hamburger-line" />
              <span className="hamburger-line" />
            </button>

            <div className="hidden items-center gap-1 pl-1 md:flex">
              <Link
                href={activePath === '/' ? '#how-it-works' : '/#how-it-works'}
                className="cl-focusable rounded-full px-3 py-1 font-mono text-[11px] font-medium text-[#434657] transition-colors hover:bg-[#E8EDFF]/70 hover:text-[#0047FF]"
              >
                How it works
              </Link>
              <Link
                href={activePath === '/' ? '#categories' : '/#categories'}
                className="cl-focusable rounded-full px-3 py-1 font-mono text-[11px] font-medium text-[#434657] transition-colors hover:bg-[#E8EDFF]/70 hover:text-[#0047FF]"
              >
                Categories
              </Link>
              <Link
                href="/about"
                className={`cl-focusable rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-colors ${
                  activePath === '/about'
                    ? 'bg-[#E8EDFF] text-[#0047FF]'
                    : 'text-[#434657] hover:bg-[#E8EDFF]/70 hover:text-[#0047FF]'
                }`}
              >
                About Us
              </Link>
            </div>
          </div>

          <Link
            href="/"
            className="cl-focusable absolute left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full px-2 py-1"
          >
            <CivicLensMark size={28} />
            <span className="font-display text-[17px] font-bold tracking-[-0.02em] text-[#191B25]">
              CivicLens
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="cl-focusable hidden rounded-full border border-[#D5D7E6] bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#191B25] transition-colors hover:border-[#0047FF]/40 hover:bg-white sm:inline-flex"
            >
              Sign In
            </Link>
            <Link href="/citizen/complaints/new" className="card-nav-cta-button cl-focusable">
              Report Issue
            </Link>
          </div>
        </div>

        <div className="card-nav-content" aria-hidden={!isOpen}>
          {NAV_CARDS.map((card) => (
            <div key={card.label} className={`nav-card ${card.bgClass}`}>
              <div className="font-display text-[17px] font-bold tracking-[-0.02em]">
                {card.label}
              </div>
              <div className="flex flex-col gap-1.5">
                {card.links.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`cl-focusable inline-flex items-center gap-1.5 rounded text-sm font-medium transition-colors ${card.linkClass}`}
                  >
                    <span aria-hidden="true">↗</span>
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </nav>
    </div>
  );
}
