import type { Metadata } from 'next';
import { LandingFooter } from '@/components/landing/LandingFooter';
import { LandingHeader } from '@/components/landing/LandingHeader';
import { LandingHero } from '@/components/landing/LandingHero';
import {
  CategoriesSection,
  FeaturesSection,
  FinalCtaSection,
  HowItWorksSection,
} from '@/components/landing/LandingSections';
import { buildPublicJsonLdGraph, SITE_DESCRIPTION, SITE_TITLE } from '@/lib/seo';

export const metadata: Metadata = {
  title: {
    absolute: SITE_TITLE,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  const jsonLd = buildPublicJsonLdGraph();

  return (
    <div className="flex min-h-screen flex-col bg-[#09090B] text-[#FAFAFA]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <LandingHeader />

      <main id="main-content" className="flex-1">
        <LandingHero />
        <HowItWorksSection />
        <CategoriesSection />
        <FeaturesSection />
        <FinalCtaSection />
      </main>

      <LandingFooter />
    </div>
  );
}
