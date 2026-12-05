import { FaqAccordion } from '@/components/FaqAccordion';
import { siteConfig } from '@/config/site';

export function FaqSection() {
  return (
    <section id="faqs" className="bg-band px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-8 text-center font-display text-[26px] font-bold tracking-[-0.02em] text-ink md:text-[36px]">
          Common Questions Before Booking
        </h2>
        <FaqAccordion faqs={siteConfig.faqs} />
      </div>
    </section>
  );
}
