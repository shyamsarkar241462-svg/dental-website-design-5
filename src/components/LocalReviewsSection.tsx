import { MapPin, Star } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function LocalReviewsSection() {
  return (
    <section className="border-t border-border-crisp bg-band px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h2 className="font-display text-[26px] font-bold tracking-[-0.02em] text-ink md:text-[36px]">
            Hyper-local patient reviews across Jaipur
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {siteConfig.reviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-xl border border-border-crisp bg-canvas p-6"
            >
              <div>
                <div
                  className="flex items-center gap-0.5 text-amber-500"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-3 text-sm leading-[1.6] text-ink">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              <div className="mt-5 border-t border-border-crisp pt-4">
                <p className="font-display text-sm font-bold text-ink">
                  {review.name}
                </p>
                <p className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-cta-ink">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {review.locality}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
