import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  Phone,
  Refrigerator,
  WashingMachine,
  Soup,
  Tv,
  AirVent,
  Flame,
  Microwave,
  Wind,
  Plug,
  Wrench,
  Thermometer,
  Droplets,
  ShieldCheck,
  Clock,
  Award,
  MapPin,
  ChevronLeft,
} from 'lucide-react';
import { SiteLayout } from '@/components/site-layout';
import { ContactCTA } from '@/components/contact-cta';
import { services } from '@/lib/services';
import { brands } from '@/lib/brands';
import { verifiedAreas } from '@/lib/areas';
import { blogPosts } from '@/lib/blog-posts';
import { siteConfig, faqs } from '@/lib/site-config';
import { serviceImageMap, blogImageMap, siteImages } from '@/lib/images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export const metadata: Metadata = {
  title: 'تعمیر لوازم خانگی در محل نیشابور | گلزاری',
  description:
    'تعمیر لوازم خانگی در محل نیشابور؛ تعمیر یخچال، لباسشویی، پکیج، ظرفشویی و سایر دستگاه‌ها در منزل شما. هماهنگی مراجعه: 09350844349',
  alternates: { canonical: 'https://neyshabur-repair.ir' },
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Refrigerator,
  WashingMachine,
  Soup,
  Tv,
  AirVent,
  Flame,
  Microwave,
  Wind,
  Plug,
  Wrench,
  Thermometer,
  Droplets,
};

const features = [
  {
    icon: Award,
    title: 'بررسی و عیب‌یابی',
    desc: 'بررسی علت خرابی پیش از پیشنهاد تعمیر',
  },
  {
    icon: ShieldCheck,
    title: 'شفافیت هزینه',
    desc: 'اعلام هزینه پیشنهادی پیش از شروع تعمیر',
  },
  {
    icon: Clock,
    title: 'هماهنگی خدمات',
    desc: 'هماهنگی تلفنی برای مراجعه تعمیرکار به محل مشتری',
  },
  {
    icon: Wrench,
    title: 'مراجعه در محل',
    desc: 'تعمیر در منزل مشتری؛ در صورت نیاز به انتقال، هماهنگی قبلی انجام می‌شود',
  },
];

export default function HomePage() {
  return (
    <SiteLayout>
      {/* Hero Section */}
      <section className="gradient-hero relative overflow-hidden py-20 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm">
                <MapPin className="h-4 w-4" />
                تعمیر لوازم خانگی در محل نیشابور
              </div>
              <h1 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                تعمیر لوازم خانگی در محل نیشابور
              </h1>
              <p className="text-lg leading-relaxed text-white/90">
                خدمات تعمیر یخچال، لباسشویی، پکیج دیواری و زمینی، ظرفشویی، تلویزیون، کولر گازی،
                اجاق گاز و سایر لوازم خانگی در نیشابور. بررسی مشکل، اعلام هزینه
                پیش از تعمیر و هماهنگی خدمات.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <a
                  href={siteConfig.phoneUrl}
                  className="flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 font-bold text-navy shadow-lg transition hover:scale-105"
                >
                  <Phone className="h-5 w-5" />
                  تماس با گلزاری
                </a>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src={siteImages.heroRepair}
                  alt="تصویرسازی خدمات تعمیر لوازم خانگی گلزاری در نیشابور"
                  width={600}
                  height={500}
                  priority
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
                <div className="absolute bottom-4 right-4 left-4 rounded-xl bg-white/95 p-4 backdrop-blur">
                  <p className="text-sm font-bold text-navy">خدمات تعمیر لوازم خانگی</p>
                  <p className="text-xs text-muted-foreground">نیشابور</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-12" aria-labelledby="home-features-heading">
        <h2 id="home-features-heading" className="mb-6 text-center text-2xl font-bold text-navy">
          مزیت‌های خدمات گلزاری
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <Card key={f.title} className="border-turquoise/20 text-center">
              <CardContent className="pt-6">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-turquoise/10">
                  <f.icon className="h-6 w-6 text-turquoise" />
                </div>
                <h3 className="mb-1 font-bold text-navy">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Services Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-navy">خدمات تعمیر لوازم خانگی</h2>
          <p className="mt-2 text-muted-foreground">
            تعمیرات تخصصی انواع لوازم خانگی در نیشابور
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = iconMap[s.icon] || Wrench;
            const img = serviceImageMap[s.slug];
            return (
              <Link key={s.slug} href={`/services/${s.slug}`}>
                <Card className="group h-full overflow-hidden transition hover:shadow-lg hover:border-turquoise">
                  {img && (
                    <div className="relative h-40 overflow-hidden">
                      <Image
                        src={img}
                        alt={s.title}
                        width={400}
                        height={200}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent" />
                      <div className="absolute bottom-2 right-2 flex h-9 w-9 items-center justify-center rounded-lg bg-white/90">
                        <Icon className="h-5 w-5 text-navy" />
                      </div>
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="text-lg">{s.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{s.description}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-turquoise">
                      اطلاعات بیشتر <ChevronLeft className="h-4 w-4" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Priority local service guides */}
      <section className="bg-muted/40 py-12" aria-labelledby="priority-service-guides">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto mb-8 max-w-3xl text-center">
            <h2 id="priority-service-guides" className="text-2xl font-bold text-navy">
              راهنمای تعمیر یخچال، لباسشویی و پکیج در نیشابور
            </h2>
            <p className="mt-3 leading-8 text-muted-foreground">
              اگر دستگاه در منزل دچار ایراد شده، نشانه خرابی و مدل آن را یادداشت کنید.
              برای بررسی و هماهنگی مراجعه تعمیرکار در نیشابور، تلفنی تماس بگیرید.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="h-full">
              <CardHeader>
                <CardTitle>
                  <Link href="/services/repair-fridge-freezer" className="hover:text-turquoise">
                    تعمیر یخچال و فریزر در نیشابور
                  </Link>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-3 text-sm leading-7 text-muted-foreground">
                  خنک‌نکردن، برفک غیرعادی، آب‌ریزی، صدای تازه یا کارکرد مداوم یخچال
                  می‌تواند علت‌های متفاوتی داشته باشد. دمای تنظیم‌شده و اینکه فریزر
                  هم گرم شده است یا نه را هنگام تماس توضیح دهید.
                </p>
                <Link href="/services/repair-fridge-freezer" className="text-sm font-semibold text-turquoise">
                  نشانه‌ها و راهنمای تعمیر یخچال
                </Link>
              </CardContent>
            </Card>
            <Card className="h-full">
              <CardHeader>
                <CardTitle>
                  <Link href="/services/repair-washing-machine" className="hover:text-turquoise">
                    تعمیر ماشین لباسشویی در نیشابور
                  </Link>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-3 text-sm leading-7 text-muted-foreground">
                  آبگیری‌نکردن، تخلیه‌نشدن، نچرخیدن دیگ، لرزش یا نشتی از ایرادهای
                  قابل بررسی هستند. مرحله توقف برنامه، کد خطا و وجود آب داخل دیگ
                  را یادداشت کنید.
                </p>
                <Link href="/services/repair-washing-machine" className="text-sm font-semibold text-turquoise">
                  نشانه‌ها و راهنمای تعمیر لباسشویی
                </Link>
              </CardContent>
            </Card>
          </div>
            <Card className="h-full">
              <CardHeader>
                <CardTitle>
                  <Link href="/services/repair-package-boiler" className="hover:text-turquoise">
                    تعمیر پکیج دیواری و زمینی در نیشابور
                  </Link>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-3 text-sm leading-7 text-muted-foreground">
                  سردشدن آب گرم، گرم‌نشدن رادیاتورها، افت فشار، خاموش‌شدن یا نمایش کد خطا
                  می‌تواند علت‌های مختلفی داشته باشد. برند، مدل، کد خطا و فشار نمایشگر را
                  هنگام تماس اعلام کنید؛ قطعات گاز و محفظه دستگاه را دستکاری نکنید.
                </p>
                <Link href="/services/repair-package-boiler" className="text-sm font-semibold text-turquoise">
                  نشانه‌ها و راهنمای تعمیر پکیج
                </Link>
              </CardContent>
            </Card>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            هماهنگی خدمات در محل نیشابور فقط از طریق تماس تلفنی:
            <a href={siteConfig.phoneUrl} className="mr-2 font-bold text-turquoise" dir="ltr">{siteConfig.phone}</a>
          </p>
        </div>
      </section>

      {/* Brands Section */}
      <section className="bg-muted/50 py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-navy">برندهای قابل بررسی</h2>
            <p className="mt-2 text-muted-foreground">
              برای هماهنگی تعمیر در محل؛ گلزاری نمایندگی رسمی برندها نیست.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
            {brands.map((b) => (
              <Link
                key={b.slug}
                href={`/brands/${b.slug}`}
                className="group rounded-xl border bg-white p-4 text-center transition hover:border-turquoise hover:shadow-md"
              >
                <div className="text-sm font-bold text-navy transition group-hover:text-turquoise">
                  {b.nameFa}
                </div>
                <div className="text-xs text-muted-foreground">{b.nameEn}</div>
              </Link>
            ))}
          </div>
          <div className="mt-6 text-center">
            <Link
              href="/brands"
              className="inline-flex items-center gap-1 text-sm font-semibold text-turquoise"
            >
              همه برندها <ChevronLeft className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-navy">محدوده ارائه خدمات</h2>
          <p className="mt-2 text-muted-foreground">
            خدمات در شهر نیشابور ارائه می‌شود؛ برای مناطق اطراف پیش از ثبت درخواست تماس بگیرید.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {verifiedAreas.map((area) => (
            <Link
              key={area.slug}
              href={area.verified ? `/areas/${area.slug}` : '/areas'}
              className="group rounded-xl border p-4 transition hover:border-turquoise hover:shadow-md"
            >
              <div className="mb-2 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-turquoise" />
                <span className="font-bold text-navy">{area.name}</span>
                {area.verified ? (
                  <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-semibold text-green-700">
                    تأیید شده
                  </span>
                ) : (
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
                    در حال تأیید
                  </span>
                )}
              </div>
              <p className="text-xs text-muted-foreground">{area.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Blog Preview */}
      <section className="bg-muted/50 py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold text-navy">وبلاگ آموزشی</h2>
              <p className="mt-2 text-muted-foreground">
                راهنماهای کاربردی برای نگهداری و عیب‌یابی لوازم خانگی
              </p>
            </div>
            <Link
              href="/blog"
              className="hidden items-center gap-1 text-sm font-semibold text-turquoise sm:inline-flex"
            >
              همه مقالات <ChevronLeft className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.slice(0, 6).map((post) => {
              const blogImg = blogImageMap[post.slug];
              return (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <Card className="group h-full overflow-hidden transition hover:shadow-lg hover:border-turquoise">
                  {blogImg && (
                    <div className="relative h-36 overflow-hidden">
                      <Image
                        src={blogImg}
                        alt={post.title}
                        width={400}
                        height={200}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent" />
                    </div>
                  )}
                  <CardHeader>
                    <span className="text-xs font-semibold text-turquoise">
                      {post.category}
                    </span>
                    <CardTitle className="text-base group-hover:text-turquoise">
                      {post.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{post.excerpt}</p>
                    <span className="mt-3 inline-block text-xs text-muted-foreground">
                      {post.readTime} مطالعه
                    </span>
                  </CardContent>
                </Card>
              </Link>
              );
            })}
          </div>
          <div className="mt-6 text-center sm:hidden">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 text-sm font-semibold text-turquoise"
            >
              همه مقالات <ChevronLeft className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mx-auto max-w-3xl px-4 py-12">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-navy">سوالات متداول</h2>
          <p className="mt-2 text-muted-foreground">
            پاسخ به سوالات رایج درباره خدمات تعمیر لوازم خانگی
          </p>
        </div>
        <Accordion type="single" collapsible>
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-right">{faq.q}</AccordionTrigger>
              <AccordionContent className="text-right text-muted-foreground">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: faqs.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a },
              })),
            }),
          }}
        />
      </section>

      <div className="mx-auto max-w-7xl px-4">
        <ContactCTA />
      </div>
    </SiteLayout>
  );
}
