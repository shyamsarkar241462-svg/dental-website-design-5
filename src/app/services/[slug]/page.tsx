import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import { CallbackFormCard } from '@/components/CallbackFormCard';
import { BreadcrumbSchema, FAQSchema, ServiceSchema } from '@/components/seo/SchemaMarkup';
import { siteConfig } from '@/config/site';
import { constructMetadata } from '@/lib/seo';

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return siteConfig.services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = siteConfig.services.find((item) => item.slug === slug);

  if (!service) {
    return constructMetadata({ title: 'Service Not Found', noIndex: true });
  }

  return constructMetadata({
    title: `${service.title} in ${siteConfig.address.city}`,
    description: service.shortDescription,
    canonicalPath: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = siteConfig.services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', item: '/' },
          { name: service.title, item: `/services/${service.slug}` },
        ]}
      />
      <FAQSchema faqs={service.faqs} />
      <ServiceSchema service={service} />

      <section className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted">
          <Link href="/" className="hover:text-ink">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="font-bold text-ink">{service.title}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
              {service.title} in {siteConfig.address.city}
            </h1>

            <div className="mt-5 flex flex-wrap gap-3 text-sm">
              <span className="rounded-md bg-urgency-tint px-4 py-1.5 font-bold text-cta-ink">
                Rate: {service.priceRange}
              </span>
              <span className="rounded-md bg-safe-bg px-4 py-1.5 font-bold text-safe-ink">
                Time: {service.duration}
              </span>
            </div>

            <p className="mt-5 text-base leading-[1.6] text-muted">
              {service.fullDescription}
            </p>

            <div className="mt-8 rounded-xl border border-border-crisp bg-band p-6">
              <h2 className="font-display text-2xl font-bold text-ink">
                Express Procedure Steps
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-ink">
                {service.procedureSteps.map((step) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-safe"
                      aria-hidden="true"
                    />
                    <span className="font-medium">{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {service.faqs.length > 0 && (
              <div className="mt-8">
                <h2 className="font-display text-2xl font-bold text-ink">
                  {service.title} FAQs
                </h2>
                <dl className="mt-4 space-y-3">
                  {service.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="rounded-xl border border-border-crisp bg-canvas p-5"
                    >
                      <dt className="font-display font-bold text-ink">{faq.question}</dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-muted">
                        {faq.answer}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <CallbackFormCard />
          </div>
        </div>
      </section>
    </>
  );
}
