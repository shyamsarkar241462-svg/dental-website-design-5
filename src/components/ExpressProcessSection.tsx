import { siteConfig } from '@/config/site';

export function ExpressProcessSection() {
  return (
    <section className="bg-canvas px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-8 font-display text-[26px] font-bold tracking-[-0.02em] text-ink md:text-[36px]">
          3-Step Express Relief Process
        </h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {siteConfig.expressSteps.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-border-crisp bg-band p-6"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-cta font-display text-sm font-bold text-white">
                {item.step}
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
