'use client';

import { Phone } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';

export function FloatingContact() {
  return (
    <a
      href={siteConfig.phoneUrl}
      className="fixed bottom-4 right-4 z-40 flex min-h-14 items-center justify-center gap-2 rounded-full bg-turquoise px-5 text-white shadow-xl transition hover:scale-105 hover:bg-turquoise-dark md:bottom-6 md:right-6"
      aria-label={`تماس تلفنی با شماره ${siteConfig.phone}`}
    >
      <Phone className="h-5 w-5" />
      <span className="font-bold">تماس تلفنی</span>
      <span dir="ltr" className="text-sm">{siteConfig.phone}</span>
    </a>
  );
}
