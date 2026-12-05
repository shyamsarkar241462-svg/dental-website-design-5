import Link from 'next/link';
import { Phone } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Urgency Strip (34px) */}
      <div className="min-h-[34px] bg-trust-dark px-4 py-1.5 text-center text-xs font-medium text-white">
        <p className="mx-auto flex max-w-6xl items-center justify-center gap-2">
          <span
            className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-safe"
            aria-hidden="true"
          />
          <span className="truncate">{siteConfig.urgencyStrip}</span>
        </p>
      </div>

      {/* Zero-Leakage Main Header (72px) */}
      <div className="h-[72px] border-b border-border-crisp bg-canvas px-4 md:px-6">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-3">
          <Link
            href="/"
            className="flex min-h-[44px] flex-col justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-cta"
          >
            <span className="font-display text-lg font-extrabold tracking-tight text-ink sm:text-xl">
              {siteConfig.shortName}
            </span>
            <span className="text-[11px] font-semibold text-safe-ink">
              {siteConfig.subtitle}
            </span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="flex items-center gap-2.5 sm:gap-3"
          >
            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-border-crisp bg-band px-3.5 py-2 text-sm font-bold text-ink transition-transform active:scale-[0.98] hover:bg-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cta sm:px-4"
            >
              <Phone className="h-4 w-4 text-cta-ink" aria-hidden="true" />
              <span className="hidden sm:inline">{siteConfig.phone}</span>
              <span className="sm:hidden">Call</span>
            </a>

            <Link
              href="/#callback-form"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-cta px-4 py-2 text-sm font-bold text-white transition-transform active:scale-[0.98] hover:bg-cta-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-trust-dark sm:px-5"
            >
              Get Free Callback
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
