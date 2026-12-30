import { Phone } from 'lucide-react';
import { SiteLayout } from '@/components/site-layout';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { siteConfig } from '@/lib/site-config';

export default function ContactPage() {
  return (
    <SiteLayout>
      <div className="bg-muted/30 py-8">
        <div className="mx-auto max-w-7xl px-4">
          <Breadcrumbs items={[{ name: 'خانه', href: '/' }, { name: 'تماس با ما' }]} />
        </div>
      </div>

      <section className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-turquoise/10 text-turquoise">
          <Phone className="h-8 w-8" />
        </div>
        <h1 className="mb-4 text-3xl font-bold text-navy">تماس تلفنی برای تعمیر لوازم خانگی در نیشابور</h1>
        <p className="mb-8 text-base leading-8 text-muted-foreground">
          برای هماهنگی بررسی و تعمیر یخچال، لباسشویی و سایر لوازم خانگی، مستقیماً تماس بگیرید.
        </p>
        <a
          href={siteConfig.phoneUrl}
          className="inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-turquoise px-8 py-4 text-lg font-bold text-white shadow-lg transition hover:bg-turquoise-dark"
          aria-label={`تماس تلفنی با گلزاری به شماره ${siteConfig.phone}`}
        >
          <Phone className="h-5 w-5" />
          <span dir="ltr">{siteConfig.phone}</span>
        </a>
        <p className="mt-4 text-sm text-muted-foreground">برای تماس، روی شماره بالا بزنید.</p>
      </section>
    </SiteLayout>
  );
}
