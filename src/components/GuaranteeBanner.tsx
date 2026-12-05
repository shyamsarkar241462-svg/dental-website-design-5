import { ShieldCheck } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function GuaranteeBanner() {
  return (
    <section className="bg-canvas px-4 py-10 md:px-6 md:py-14">
      <div className="mx-auto max-w-6xl rounded-xl border-2 border-cta/30 bg-urgency-tint p-6 sm:p-10">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-cta text-white">
            <ShieldCheck className="h-7 w-7" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              {siteConfig.guarantee.headline}
            </h2>
            <p className="mt-2 max-w-[65ch] text-base leading-[1.6] text-muted">
              {siteConfig.guarantee.text}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
