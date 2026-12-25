import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Phone, ChevronLeft, MapPin, CheckCircle } from 'lucide-react';
import { SiteLayout } from '@/components/site-layout';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { ContactCTA } from '@/components/contact-cta';
import { serviceAreas } from '@/lib/areas';
import { services } from '@/lib/services';
import { siteConfig } from '@/lib/site-config';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Image from 'next/image';
import { siteImages } from '@/lib/images';

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return serviceAreas.filter((a) => a.verified).map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const area = serviceAreas.find((a) => a.slug === params.slug && a.verified);
  if (!area) return {};
  return {
    title: `تعمیر لوازم خانگی در ${area.name} | گلزاری`,
    description: `تعمیرات تخصصی لوازم خانگی در ${area.name} توسط مرکز گلزاری. تعمیر یخچال، لباسشویی، ظرفشویی، تلویزیون و سایر لوازم خانگی.`,
    alternates: { canonical: `https://neyshabur-repair.ir/areas/${area.slug}` },
  };
}

function generateAreaContent(areaName: string): string {
  return `مرکز تعمیرات گلزاری در شهر ${areaName} درخواست تعمیر لوازم خانگی را بررسی و برای سرویس‌دهی هماهنگی انجام می‌دهد. این صفحه فقط محدوده‌ای را معرفی می‌کند که در اطلاعات فعلی سایت تأیید شده است؛ پوشش محله یا روستای خارج از محدوده شهر باید پیش از ثبت درخواست تلفنی بررسی شود.

## چه دستگاه‌هایی در فهرست خدمات هستند؟

خدمات درج‌شده در سایت شامل یخچال و فریزر، ماشین لباسشویی، ماشین ظرفشویی، تلویزیون، کولر گازی، اجاق گاز و فر، پکیج و آبگرمکن است. پذیرش هر درخواست به نوع دستگاه، مدل و امکان ارائه سرویس بستگی دارد؛ برای اطمینان از پوشش دستگاه خود، پیش از مراجعه تماس بگیرید.

## پیش از تماس چه اطلاعاتی آماده کنید؟

- نوع دستگاه و برند آن
- مدل دستگاه از روی برچسب مشخصات
- شرح مشکل و زمان شروع آن
- کد خطا، اگر روی نمایشگر دیده می‌شود

ارائه این اطلاعات به بررسی اولیه و هماهنگی بهتر کمک می‌کند. علت خرابی و هزینه نهایی فقط پس از بررسی دستگاه مشخص می‌شود.

## هزینه و زمان مراجعه

هزینه تعمیر به نوع ایراد، مدل دستگاه و قطعه موردنیاز بستگی دارد. زمان مراجعه نیز پس از تماس و بررسی ظرفیت سرویس‌دهی هماهنگ می‌شود؛ بنابراین بدون هماهنگی قبلی، زمان قطعی یا تعمیر همان‌روز قابل تضمین نیست.

## هماهنگی درخواست در ${areaName}

برای بررسی امکان سرویس و هماهنگی مراجعه در ${areaName} با شماره ${siteConfig.phone} تماس بگیرید. گلزاری نمایندگی رسمی برندهای لوازم خانگی نیست و خدمات را به‌عنوان مرکز مستقل تعمیرات ارائه می‌کند.`;
}

export default function AreaPage({ params }: Props) {
  const area = serviceAreas.find((a) => a.slug === params.slug && a.verified);
  if (!area) notFound();

  const content = generateAreaContent(area.name);

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `تعمیر لوازم خانگی در ${area.name}`,
    description: `تعمیرات تخصصی لوازم خانگی در ${area.name} توسط مرکز گلزاری`,
    provider: {
      '@type': 'LocalBusiness',
      name: siteConfig.name,
      telephone: siteConfig.phoneIntl,
      areaServed: area.name,
    },
  };

  const renderContent = () => {
    const lines = content.split('\n');
    const elements: React.ReactNode[] = [];
    let currentList: string[] = [];

    const flushList = (key: number) => {
      if (currentList.length > 0) {
        elements.push(
          <ul key={`ul-${key}`} className="mb-4 list-disc space-y-1 pr-6 text-muted-foreground">
            {currentList.map((item, i) => (
              <li key={i} dangerouslySetInnerHTML={{ __html: item }} />
            ))}
          </ul>
        );
        currentList = [];
      }
    };

    lines.forEach((line, i) => {
      if (line.startsWith('## ')) {
        flushList(i);
        elements.push(<h2 key={i} className="mt-8 mb-3 text-xl font-bold text-navy">{line.slice(3)}</h2>);
      } else if (line.startsWith('### ')) {
        flushList(i);
        elements.push(<h3 key={i} className="mt-6 mb-2 text-lg font-semibold text-navy">{line.slice(4)}</h3>);
      } else if (line.startsWith('- ')) {
        currentList.push(line.slice(2));
      } else if (line.trim()) {
        flushList(i);
        elements.push(
          <p key={i} className="mb-4 leading-loose text-muted-foreground">{line}</p>
        );
      }
    });
    flushList(999);
    return elements;
  };

  return (
    <SiteLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />

      <div className="bg-muted/30 py-8">
        <div className="mx-auto max-w-7xl px-4">
          <Breadcrumbs
            items={[
              { name: 'خانه', href: '/' },
              { name: 'مناطق تحت پوشش', href: '/areas' },
              { name: area.name },
            ]}
          />
        </div>
      </div>

      <article className="mx-auto max-w-4xl px-4 py-8">
        <div className="mb-4 flex items-center gap-3">
          <MapPin className="h-8 w-8 text-turquoise" />
          <h1 className="text-3xl font-bold text-navy">
            تعمیر لوازم خانگی در {area.name}
          </h1>
        </div>
        <p className="mb-6 text-lg text-muted-foreground">{area.description}</p>

        <div className="relative mb-8 h-64 overflow-hidden rounded-xl sm:h-80">
          <Image
            src={siteImages.neyshabur}
            alt={`نمای شهر ${area.name}`}
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="mb-8 flex flex-wrap gap-4">
          <a
            href={siteConfig.phoneUrl}
            className="flex items-center gap-2 rounded-lg bg-turquoise px-5 py-2.5 font-semibold text-white transition hover:bg-turquoise-dark"
          >
            <Phone className="h-4 w-4" />
            تماس فوری گلزاری
          </a>
        </div>

        <div className="prose-persian max-w-none">{renderContent()}</div>

        {/* Services Grid */}
        <section className="my-8">
          <h2 className="mb-4 text-2xl font-bold text-navy">خدمات تعمیر در {area.name}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {services.slice(0, 6).map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="flex items-center justify-between rounded-lg border p-4 transition hover:border-turquoise hover:shadow-sm"
              >
                <span className="text-sm font-medium">{s.shortTitle}</span>
                <ChevronLeft className="h-4 w-4 text-turquoise" />
              </Link>
            ))}
          </div>
        </section>

        <ContactCTA
          title={`در ${area.name} هستید و لوازم خانگی شما نیاز به تعمیر دارد؟`}
          description="همین حالا تماس بگیرید تا تکنسین متخصص ما به شما کمک کند."
        />
      </article>
    </SiteLayout>
  );
}
