import Link from 'next/link';
import { CivicLensMark } from './CivicLensMark';

export function LandingFooter() {
  return (
    <footer className="border-t border-[#14172B]/8 bg-[#FFFFFF]">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-10 lg:py-14">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div className="max-w-xs">
            <Link href="/" className="cl-focusable inline-flex items-center gap-2.5 rounded-lg">
              <CivicLensMark size={28} />
              <span className="text-[16px] font-bold tracking-[-0.02em] text-[#14172B]">
                CivicLens
              </span>
            </Link>
            <p className="mt-3 text-[13px] leading-[1.65] text-[#5B6178]">
              Smart civic issue reporting and transparent complaint tracking connecting residents
              with municipal departments.
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="grid grid-cols-2 gap-10 sm:gap-16"
          >
            <div>
              <h3 className="text-[11px] font-semibold tracking-[0.1em] text-[#7C8299] uppercase">
                Platform
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-[13px] font-medium text-[#5B6178]">
                <li>
                  <Link
                    href="#how-it-works"
                    className="cl-focusable rounded transition-colors hover:text-[#5B45F5]"
                  >
                    How it works
                  </Link>
                </li>
                <li>
                  <Link
                    href="#categories"
                    className="cl-focusable rounded transition-colors hover:text-[#5B45F5]"
                  >
                    Categories
                  </Link>
                </li>
                <li>
                  <Link
                    href="#features"
                    className="cl-focusable rounded transition-colors hover:text-[#5B45F5]"
                  >
                    Features
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="cl-focusable rounded transition-colors hover:text-[#5B45F5]"
                  >
                    About Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold tracking-[0.1em] text-[#7C8299] uppercase">
                Account
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-[13px] font-medium text-[#5B6178]">
                <li>
                  <Link
                    href="/citizen/complaints/new"
                    className="cl-focusable rounded transition-colors hover:text-[#5B45F5]"
                  >
                    Report an Issue
                  </Link>
                </li>
                <li>
                  <Link
                    href="/login"
                    className="cl-focusable rounded transition-colors hover:text-[#5B45F5]"
                  >
                    Sign In
                  </Link>
                </li>
                <li>
                  <Link
                    href="/register"
                    className="cl-focusable rounded transition-colors hover:text-[#5B45F5]"
                  >
                    Register
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#14172B]/8 pt-6 text-[12px] text-[#7C8299] sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#12B886]" aria-hidden="true" />
            <span>CivicLens — Smart Civic Issue Reporting</span>
          </div>
          <span>Designed for cleaner, safer, better-connected communities.</span>
        </div>
      </div>
    </footer>
  );
}

