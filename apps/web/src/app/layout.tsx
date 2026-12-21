import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Plus_Jakarta_Sans, Syne } from 'next/font/google';
import type { ReactNode } from 'react';
import { GLOBAL_METADATA, ROOT_VIEWPORT } from '@/lib/seo';
import './globals.css';

const syne = Syne({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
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
      className={`dark ${syne.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#09090B] font-sans text-[#FAFAFA] antialiased selection:bg-[#FFFFFF] selection:text-[#09090B]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-xl focus:bg-[#FFFFFF] focus:px-4 focus:py-2.5 focus:font-mono focus:text-xs focus:font-semibold focus:tracking-[0.04em] focus:text-[#09090B] focus:shadow-lg focus:outline-2 focus:outline-offset-2 focus:outline-[#3B82F6]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
