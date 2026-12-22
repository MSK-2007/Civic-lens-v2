import type { Metadata, Viewport } from 'next';
import { DM_Sans, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import { GLOBAL_METADATA, ROOT_VIEWPORT } from '@/lib/seo';
import './globals.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = GLOBAL_METADATA;
export const viewport: Viewport = ROOT_VIEWPORT;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-IN"
      className={`light ${dmSans.variable} ${jetbrainsMono.variable}`}
      style={{ ['--font-display' as string]: 'var(--font-sans)' }}
    >
      <body className="glass-canvas min-h-screen font-sans text-[#191B25] antialiased selection:bg-[#0047FF] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-[#0047FF] focus:px-4 focus:py-2.5 focus:font-mono focus:text-xs focus:font-semibold focus:tracking-[0.04em] focus:text-white focus:shadow-lg focus:outline-2 focus:outline-offset-2 focus:outline-[#0047FF]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
