import { Check, MessageCircle, Phone } from 'lucide-react';
import { CallbackFormCard } from '@/components/CallbackFormCard';
import { siteConfig } from '@/config/site';

export function HeroSection() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${siteConfig.name}, I need urgent/same-day dental consultation with ${siteConfig.doctor.name}.`,
  )}`;

  return (
    <section className="bg-canvas px-4 py-10 md:px-6 md:py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left 7 Cols: Pitch + Power Bullets + Direct Call */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-md border border-green-200 bg-safe-bg px-3 py-1.5 text-xs font-bold text-safe-ink">
            <Check className="h-4 w-4 text-safe" aria-hidden="true" />
            <span>{siteConfig.hero.trustPill}</span>
          </div>

          <h1 className="mt-4 font-display text-[32px] leading-[1.08] font-extrabold tracking-[-0.025em] text-ink sm:text-[44px] lg:text-[52px]">
            {siteConfig.hero.headline}
          </h1>

          <ul className="mt-6 space-y-3 text-base leading-[1.6] text-muted">
            {siteConfig.hero.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-safe-bg text-safe">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="font-medium text-ink">{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-lg bg-cta px-7 py-4 font-display text-lg font-bold text-white transition-transform active:scale-[0.98] hover:bg-cta-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-trust-dark"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call Now for Express Slot
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg border-2 border-trust-dark bg-white px-6 py-4 font-display text-base font-bold text-ink transition-transform active:scale-[0.98] hover:bg-band focus:outline-none focus-visible:ring-2 focus-visible:ring-cta"
            >
              <MessageCircle className="h-5 w-5 text-safe" aria-hidden="true" />
              WhatsApp Clinic
            </a>
          </div>
        </div>

        {/* Right 5 Cols: Instant Callback Conversion Box */}
        <div className="lg:col-span-5">
          <CallbackFormCard />
        </div>
      </div>
    </section>
  );
}
