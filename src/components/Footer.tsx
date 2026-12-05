import Link from 'next/link';
import { siteConfig } from '@/config/site';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-trust-dark px-4 pt-12 pb-24 text-white md:px-6 md:pb-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-10 sm:grid-cols-3">
          {/* Column 1: Services */}
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-300">
              Express Services
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-200">
              {siteConfig.services.map((service) => (
                <li key={service.id}>
                  <Link href={`/services/${service.slug}`} className="hover:text-white">
                    {service.title} ({service.startsAt})
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Areas Served in Jaipur */}
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-300">
              Areas Served in Jaipur
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-200">
              {siteConfig.localities.map((loc) => (
                <li key={loc.slug}>
                  <Link href={`/locations/${loc.slug}`} className="hover:text-white">
                    Dentist in {loc.name}, {loc.city}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className="hover:text-white">
                  Clinic Directions &amp; Map
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Timings */}
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-300">
              Contact &amp; Timings
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-200">
              <li>
                {siteConfig.address.street}, {siteConfig.address.locality},{' '}
                {siteConfig.address.city} {siteConfig.address.postalCode}
              </li>
              <li>
                <a href={`tel:${siteConfig.phone}`} className="font-bold text-white underline">
                  Call: {siteConfig.phone}
                </a>
              </li>
              {siteConfig.openingHours.map((slot) => (
                <li key={slot.label} className="text-xs text-slate-300">
                  {slot.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="pt-6 text-center text-xs text-slate-300 sm:text-left">
          © {siteConfig.name} • {siteConfig.doctor.name} ({siteConfig.doctor.registrationNumber})
        </p>
      </div>
    </footer>
  );
}
