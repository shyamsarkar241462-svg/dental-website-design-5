import { CheckCircle2 } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function TrustPillarsStrip() {
  return (
    <section
      aria-label="Speed and pricing guarantees"
      className="border-y border-border-crisp bg-band px-4 py-6 md:px-6"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {siteConfig.trustPillars.map((pillar) => (
          <div
            key={pillar.title}
            className="flex items-center gap-3 rounded-lg border border-border-crisp bg-canvas px-4 py-3"
          >
            <CheckCircle2 className="h-5 w-5 shrink-0 text-safe" aria-hidden="true" />
            <div>
              <p className="font-display text-sm font-bold text-ink">{pillar.title}</p>
              <p className="text-xs text-muted">{pillar.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
