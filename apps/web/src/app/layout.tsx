import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import type { ReactNode } from 'react';
import { GLOBAL_METADATA, ROOT_VIEWPORT } from '@/lib/seo';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = GLOBAL_METADATA;
export const viewport: Viewport = ROOT_VIEWPORT;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={inter.variable}>
      <body className="min-h-screen bg-[#F8F9FC] font-sans text-[#14172B] antialiased selection:bg-[#5B45F5]/15 selection:text-[#14172B]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-xl focus:bg-[#5B45F5] focus:px-4 focus:py-2.5 focus:text-xs focus:font-semibold focus:tracking-[0.04em] focus:text-[#FFFFFF] focus:shadow-lg focus:outline-2 focus:outline-offset-2 focus:outline-[#14172B]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
