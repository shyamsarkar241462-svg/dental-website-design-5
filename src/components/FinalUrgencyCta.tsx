import { MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function FinalUrgencyCta() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${siteConfig.name}, I need a same-day dental appointment.`,
  )}`;

  return (
    <section className="bg-trust-dark px-4 py-12 text-center text-white md:px-6 md:py-16">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          Need Dental Relief Today? Don&apos;t Wait.
        </h2>
        <p className="mt-3 text-base text-slate-300">
          Same-day slots open across Raja Park, Adarsh Nagar &amp; Tilak Nagar. Call now for priority arrival.
        </p>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={`tel:${siteConfig.phone}`}
            className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-lg bg-cta px-8 py-4 font-display text-lg font-bold text-white transition-transform active:scale-[0.98] hover:bg-cta-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call {siteConfig.phone} Now
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-lg border-2 border-white/30 bg-white/10 px-7 py-4 font-display text-base font-bold text-white transition-transform active:scale-[0.98] hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <MessageCircle className="h-5 w-5 text-emerald-400" aria-hidden="true" />
            Book on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
