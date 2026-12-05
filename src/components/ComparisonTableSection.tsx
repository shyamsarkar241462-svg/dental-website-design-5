import { Check, X } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function ComparisonTableSection() {
  return (
    <section className="border-y border-border-crisp bg-band px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <h2 className="font-display text-[26px] font-bold tracking-[-0.02em] text-ink md:text-[36px]">
            {siteConfig.shortName} vs. Unorganized Local Clinics
          </h2>
          <p className="mt-2 text-base text-muted">
            Why 850+ Jaipur patients switch to fixed-rate, zero-wait care.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Left Column: Our Brand */}
          <div className="rounded-xl border-2 border-cta bg-urgency-tint p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-ink">
              {siteConfig.name} (Verified Standard)
            </h3>
            <ul className="mt-5 space-y-4">
              {siteConfig.comparisonRows.map((row) => (
                <li key={row.ourBrand} className="flex items-start gap-3 text-base font-medium text-ink">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-safe text-white">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{row.ourBrand}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Random Local Vendors */}
          <div className="rounded-xl border border-border-crisp bg-canvas p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-muted">
              Random Local Clinics
            </h3>
            <ul className="mt-5 space-y-4">
              {siteConfig.comparisonRows.map((row) => (
                <li key={row.localVendors} className="flex items-start gap-3 text-base text-muted">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-700">
                    <X className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{row.localVendors}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
