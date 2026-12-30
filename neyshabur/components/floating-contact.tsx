'use client';

import { Phone } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';

export function FloatingContact() {
  return (
    <a
      href={siteConfig.phoneUrl}
      className="fixed bottom-3 left-3 right-3 z-30 flex min-h-14 items-center justify-center gap-2 rounded-xl bg-turquoise px-5 text-white shadow-xl transition hover:bg-turquoise-dark md:bottom-6 md:left-auto md:right-6 md:z-40 md:w-auto md:rounded-full md:hover:scale-105"
      aria-label={`تماس تلفنی با شماره ${siteConfig.phone}`}
    >
      <Phone className="h-5 w-5" />
      <span className="font-bold">تماس تلفنی</span>
      <span dir="ltr" className="text-sm">{siteConfig.phone}</span>
    </a>
  );
}
