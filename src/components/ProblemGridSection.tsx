import { ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function ProblemGridSection() {
  return (
    <section id="services" className="bg-canvas px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h2 className="font-display text-[26px] font-bold tracking-[-0.02em] text-ink md:text-[36px]">
            Pick your dental problem — fixed starting rates
          </h2>
          <p className="mt-2 text-base text-muted">
            Select your issue below to get an instant slot and written rate card on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.services.map((service) => {
            const waUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
              `Hi ${siteConfig.name}, I want to book ${service.title} (${service.startsAt}) today.`,
            )}`;

            return (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-xl border border-border-crisp bg-canvas p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-ink">
                      {service.title}
                    </h3>
                    <span className="shrink-0 rounded-md bg-urgency-tint px-2.5 py-1 text-xs font-bold text-cta-ink">
                      {service.startsAt}
                    </span>
                  </div>
                  <p className="mt-3 text-[15px] leading-[1.6] text-muted">
                    {service.shortDescription}
                  </p>
                </div>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-trust-dark px-4 py-3 text-sm font-bold text-white transition-transform active:scale-[0.98] hover:bg-gray-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-cta"
                >
                  <span>Book on WhatsApp</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
