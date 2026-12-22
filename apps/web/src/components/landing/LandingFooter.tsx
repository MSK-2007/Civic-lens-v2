import Link from 'next/link';
import { CivicLensMark } from './CivicLensMark';

export function LandingFooter() {
  return (
    <footer className="border-t border-[#D5D7E6]/70 bg-white/55 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-10 lg:py-14">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div className="max-w-xs">
            <Link href="/" className="cl-focusable inline-flex items-center gap-2.5 rounded-full">
              <CivicLensMark size={28} />
              <span className="font-display text-[16px] font-bold tracking-[-0.02em] text-[#191B25]">
                CivicLens
              </span>
            </Link>
            <p className="mt-3 text-[13px] leading-[1.65] text-[#434657]">
              Smart civic issue reporting and transparent complaint tracking connecting residents
              with municipal departments.
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="grid grid-cols-2 gap-10 sm:gap-16">
            <div>
              <h3 className="font-mono text-[10px] font-semibold tracking-[0.15em] text-[#747688] uppercase">
                Platform
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-[13px] font-medium text-[#434657]">
                <li>
                  <Link
                    href="#how-it-works"
                    className="cl-focusable rounded transition-colors hover:text-[#0047FF]"
                  >
                    How it works
                  </Link>
                </li>
                <li>
                  <Link
                    href="#categories"
                    className="cl-focusable rounded transition-colors hover:text-[#0047FF]"
                  >
                    Categories
                  </Link>
                </li>
                <li>
                  <Link
                    href="#features"
                    className="cl-focusable rounded transition-colors hover:text-[#0047FF]"
                  >
                    Features
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="cl-focusable rounded transition-colors hover:text-[#0047FF]"
                  >
                    About Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[10px] font-semibold tracking-[0.15em] text-[#747688] uppercase">
                Account
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-[13px] font-medium text-[#434657]">
                <li>
                  <Link
                    href="/citizen/complaints/new"
                    className="cl-focusable rounded transition-colors hover:text-[#0047FF]"
                  >
                    Report an Issue
                  </Link>
                </li>
                <li>
                  <Link
                    href="/login"
                    className="cl-focusable rounded transition-colors hover:text-[#0047FF]"
                  >
                    Sign In
                  </Link>
                </li>
                <li>
                  <Link
                    href="/register"
                    className="cl-focusable rounded transition-colors hover:text-[#0047FF]"
                  >
                    Register
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#D5D7E6]/60 pt-6 font-mono text-[11px] text-[#747688] sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" aria-hidden="true" />
            <span>CivicLens — Smart Civic Issue Reporting</span>
          </div>
          <span>Transparent public infrastructure accountability</span>
        </div>
      </div>
    </footer>
  );
}
