import type { Metadata } from 'next';
import Link from 'next/link';
import { BreadcrumbSchema } from '@/components/seo/SchemaMarkup';
import { siteConfig } from '@/config/site';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: 'About Arvane Dental Clinic',
  description: `Learn about ${siteConfig.name} and ${siteConfig.doctor.name} in ${siteConfig.address.locality}, ${siteConfig.address.city}.`,
  canonicalPath: '/about',
});

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', item: '/' },
          { name: 'About', item: '/about' },
        ]}
      />

      <section className="mx-auto max-w-5xl px-4 py-12 md:px-6 md:py-16">
        <span className="inline-block rounded-md bg-safe-bg px-3 py-1 text-xs font-bold text-safe-ink">
          ABOUT {siteConfig.shortName.toUpperCase()}
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
          {siteConfig.name} — Led by {siteConfig.doctor.name}
        </h1>
        <p className="mt-4 max-w-[60ch] text-base leading-[1.6] text-muted sm:text-lg">
          {siteConfig.doctor.bio}
        </p>

        <div className="mt-8 grid gap-4 rounded-xl border border-border-crisp bg-band p-6 sm:grid-cols-3">
          <div>
            <p className="font-display text-3xl font-extrabold text-cta-ink">
              {siteConfig.socials.ratingValue} ★
            </p>
            <p className="mt-1 text-sm text-muted">
              {siteConfig.socials.reviewCount}+ Verified Patient Reviews
            </p>
          </div>
          <div>
            <p className="font-display text-3xl font-extrabold text-ink">
              Same-Day
            </p>
            <p className="mt-1 text-sm text-muted">
              Priority Emergency &amp; Pain Relief Slots
            </p>
          </div>
          <div>
            <p className="font-display text-3xl font-extrabold text-ink">
              {siteConfig.address.locality}
            </p>
            <p className="mt-1 text-sm text-muted">{siteConfig.address.city}</p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-cta px-6 py-3 text-base font-bold text-white hover:bg-cta-hover"
          >
            Book Express Visit
          </Link>
          <Link
            href="/#services"
            className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-border-crisp bg-canvas px-6 py-3 text-base font-bold text-ink hover:bg-band"
          >
            View Fixed Rate Card
          </Link>
        </div>
      </section>
    </>
  );
}
