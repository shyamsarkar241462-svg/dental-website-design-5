import type { Metadata } from 'next';
import { ComparisonTableSection } from '@/components/ComparisonTableSection';
import { ExpressProcessSection } from '@/components/ExpressProcessSection';
import { FaqSection } from '@/components/FaqSection';
import { FinalUrgencyCta } from '@/components/FinalUrgencyCta';
import { GuaranteeBanner } from '@/components/GuaranteeBanner';
import { HeroSection } from '@/components/HeroSection';
import { LocalReviewsSection } from '@/components/LocalReviewsSection';
import { ProblemGridSection } from '@/components/ProblemGridSection';
import { TrustPillarsStrip } from '@/components/TrustPillarsStrip';
import { FAQSchema, PhysicianSchema, ReviewSchema } from '@/components/seo/SchemaMarkup';
import { siteConfig } from '@/config/site';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  canonicalPath: '/',
});

export default function HomePage() {
  return (
    <>
      <FAQSchema faqs={siteConfig.faqs} />
      <PhysicianSchema />
      <ReviewSchema />
      <HeroSection />
      <TrustPillarsStrip />
      <ProblemGridSection />
      <ComparisonTableSection />
      <ExpressProcessSection />
      <LocalReviewsSection />
      <GuaranteeBanner />
      <FaqSection />
      <FinalUrgencyCta />
    </>
  );
}
