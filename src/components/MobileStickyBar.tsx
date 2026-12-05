import { MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function MobileStickyBar() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${siteConfig.name}, I need a same-day dental slot.`,
  )}`;

  return (
    <div className="fixed bottom-0 z-50 flex h-16 w-full md:hidden">
      <a
        href={`tel:${siteConfig.phone}`}
        className="flex flex-1 items-center justify-center gap-2 bg-trust-dark font-display text-sm font-bold tracking-wide text-white"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        CALL NOW
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 items-center justify-center gap-2 bg-cta font-display text-sm font-bold tracking-wide text-white hover:bg-cta-hover"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        WHATSAPP
      </a>
    </div>
  );
}
