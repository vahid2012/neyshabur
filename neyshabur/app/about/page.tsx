import type { Metadata } from 'next';
import { Phone, Award, ShieldCheck, Wrench, MapPin } from 'lucide-react';
import { SiteLayout } from '@/components/site-layout';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { ContactCTA } from '@/components/contact-cta';
import { siteConfig } from '@/lib/site-config';
import { services } from '@/lib/services';
import { brands } from '@/lib/brands';
import Image from 'next/image';
import { siteImages } from '@/lib/images';

export const metadata: Metadata = {
  title: 'درباره ما - تعمیرات تخصصی لوازم خانگی گلزاری',
  description:
    'درباره مرکز تعمیرات تخصصی لوازم خانگی گلزاری در نیشابور. خدمات تعمیر حرفه‌ای لوازم خانگی با تکنسین‌های متخصص.',
  alternates: { canonical: 'https://neyshabur-repair.ir/about' },
};

export default function AboutPage() {
  const stats = [
    { label: 'انواع لوازم خانگی', value: `${services.length}+` },
    { label: 'برندهای تحت پوشش', value: `${brands.length}` },
    { label: 'روش هماهنگی', value: 'تماس تلفنی' },
    { label: 'محل خدمت', value: 'نیشابور' },
  ];

  return (
    <SiteLayout>
      <div className="bg-muted/30 py-8">
        <div className="mx-auto max-w-7xl px-4">
          <Breadcrumbs items={[{ name: 'خانه', href: '/' }, { name: 'درباره ما' }]} />
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-12">
        <h1 className="mb-6 text-3xl font-bold text-navy">درباره تعمیرات گلزاری</h1>

        <div className="relative mb-8 h-64 overflow-hidden rounded-xl sm:h-80">
          <Image
            src={siteImages.technicianRepair}
            alt="تعمیرات تخصصی لوازم خانگی گلزاری"
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="mb-8 space-y-4 leading-loose text-muted-foreground">
          <p>
            گلزاری یک مرکز مستقل تعمیر لوازم خانگی در نیشابور است. خدمات تعمیر در محل مشتری ارائه می‌شود و زمان مراجعه پس از تماس تلفنی هماهنگ خواهد شد.
          </p>
          <p>
            فهرست خدمات سایت شامل یخچال و فریزر، ماشین لباسشویی، ماشین ظرفشویی، تلویزیون،
            کولر گازی، اجاق گاز و فر، مایکروویو، جاروبرقی و لوازم برقی کوچک است.
            برای بررسی امکان تعمیر دستگاه خود، برند، مدل و نشانه خرابی را هنگام تماس اعلام کنید.
          </p>
          <p>
            پس از بررسی دستگاه، علت خرابی و هزینه پیشنهادی اعلام می‌شود. در صورت نیاز به
            قطعه یا انتقال دستگاه به محل دیگر، موضوع و هزینه مربوط پیش از انجام کار
            با مشتری هماهنگ خواهد شد.
          </p>
        </div>

        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-xl border bg-card p-4 text-center">
              <div className="text-2xl font-bold text-turquoise">{s.value}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="mb-8 grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border p-6">
            <Award className="mb-3 h-8 w-8 text-turquoise" />
            <h2 className="mb-2 font-bold text-navy">هماهنگی تلفنی</h2>
            <p className="text-sm text-muted-foreground">
              برای بررسی دستگاه، نوع، برند، مدل و نشانه خرابی را تلفنی اعلام کنید تا امکان خدمت و زمان مراجعه هماهنگ شود.
            </p>
          </div>
          <div className="rounded-xl border p-6">
            <ShieldCheck className="mb-3 h-8 w-8 text-turquoise" />
            <h2 className="mb-2 font-bold text-navy">شفافیت هزینه</h2>
            <p className="text-sm text-muted-foreground">
              پیش از شروع تعمیر، نتیجه بررسی و هزینه پیشنهادی به مشتری اعلام
              می‌شود تا درباره انجام کار تصمیم بگیرد.
            </p>
          </div>
          <div className="rounded-xl border p-6">
            <Wrench className="mb-3 h-8 w-8 text-turquoise" />
            <h2 className="mb-2 font-bold text-navy">هماهنگی قطعات</h2>
            <p className="text-sm text-muted-foreground">
              در صورت نیاز به تعویض قطعه، نوع قطعه و هزینه آن پیش از انجام کار
              با مشتری مطرح می‌شود.
            </p>
          </div>
          <div className="rounded-xl border p-6">
            <MapPin className="mb-3 h-8 w-8 text-turquoise" />
            <h2 className="mb-2 font-bold text-navy">هماهنگی خدمات</h2>
            <p className="text-sm text-muted-foreground">
              تعمیرکار برای بررسی دستگاه به محل مشتری در نیشابور مراجعه می‌کند. اگر انتقال دستگاه لازم باشد، پیش از هر اقدامی هماهنگ می‌شود.
            </p>
          </div>
        </div>

        <div className="mb-8 rounded-xl bg-muted/50 p-6">
          <h2 className="mb-3 font-bold text-navy">تعهد ما به مشتریان</h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• ارائه خدمات تعمیر با کیفیت و حرفه‌ای</li>
            <li>• شفافیت کامل در هزینه‌ها</li>
            <li>• توضیح مشکل و راهکار پیشنهادی پیش از تعمیر</li>
            <li>• اعلام هزینه پیش از شروع کار</li>
            <li>• هماهنگی درباره قطعات و شیوه انجام تعمیر</li>
            <li>• هماهنگی زمان مراجعه پیش از اعزام</li>
            <li>• مشاوره صادقانه درباره تعمیر یا تعویض</li>
          </ul>
        </div>

        <div className="mb-8 rounded-lg border border-amber-200 bg-amber-50 p-6">
          <h2 className="mb-2 font-bold text-amber-800">توضیح مهم</h2>
          <p className="text-sm text-amber-700">
            ما نمایندگی رسمی هیچ برند سازنده لوازم خانگی نیستیم. خدمات ما
            تعمیرات تخصصی توسط تکنسین‌های متخصص است و هیچ ارتباط رسمی با
            شرکت‌های سازنده ندارد.
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
          <a
            href={siteConfig.phoneUrl}
            className="flex items-center gap-2 rounded-lg bg-turquoise px-6 py-3 font-bold text-white transition hover:bg-turquoise-dark"
          >
            <Phone className="h-5 w-5" />
            تماس فوری گلزاری
          </a>
        </div>

        <ContactCTA />
      </div>
    </SiteLayout>
  );
}
