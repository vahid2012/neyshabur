import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Phone, ChevronLeft, Info } from 'lucide-react';
import { SiteLayout } from '@/components/site-layout';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { ContactCTA } from '@/components/contact-cta';
import { brands, Brand } from '@/lib/brands';
import { services } from '@/lib/services';
import { blogPosts } from '@/lib/blog-posts';
import { siteConfig } from '@/lib/site-config';

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return brands.map((b) => ({ slug: b.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const brand = brands.find((b) => b.slug === params.slug);
  if (!brand) return {};
  return {
    title: `تعمیر ${brand.nameFa} در نیشابور | گلزاری`,
    description: `تعمیر لوازم خانگی ${brand.nameFa} در نیشابور؛ ${brand.appliances.join('، ')}. هماهنگی بررسی و تعمیر در محل مشتری با تماس تلفنی.`,
    alternates: { canonical: `https://neyshabur-repair.ir/brands/${brand.slug}` },
    openGraph: {
      title: `تعمیر ${brand.nameFa} در نیشابور | گلزاری`,
      description: `بررسی و تعمیر ${brand.nameFa} در نیشابور؛ ${brand.appliances.join('، ')}. برای هماهنگی مراجعه در محل تماس بگیرید.`,
    },
  };
}

function generateBrandContent(brand: Brand): string {
  return `در این صفحه اطلاعات درخواست تعمیر لوازم خانگی برند ${brand.nameFa} (${brand.nameEn}) در نیشابور را می‌خوانید. گلزاری یک مرکز مستقل تعمیرات است و نمایندگی رسمی این برند محسوب نمی‌شود.

## دستگاه‌های درج‌شده برای این برند

در فهرست خدمات فعلی سایت، دستگاه‌های زیر برای برند ${brand.nameFa} درج شده‌اند: ${brand.appliances.join('، ')}. خدمات تعمیر در محل مشتری در نیشابور ارائه می‌شود؛ زمان مراجعه و امکان انجام کامل تعمیر در محل به نوع ایراد و نیاز به قطعه بستگی دارد. اگر انتقال دستگاه لازم باشد، پیش از هر اقدامی با شما هماهنگ می‌شود.

## برای ثبت درخواست چه اطلاعاتی آماده کنید؟

- نوع دستگاه و مدل دقیق درج‌شده روی برچسب مشخصات
- شرح نشانه خرابی و زمان شروع مشکل
- کد خطا، در صورت نمایش روی دستگاه
- توضیح کارهایی که پیش از این برای رفع مشکل انجام داده‌اید

این اطلاعات به بررسی اولیه درخواست کمک می‌کند؛ تشخیص قطعی پس از بررسی دستگاه انجام می‌شود.

## هزینه تعمیر چگونه مشخص می‌شود؟

هزینه به نوع خرابی، مدل دستگاه و قطعه موردنیاز بستگی دارد. پس از بررسی و مشخص‌شدن علت، هزینه به شما اعلام می‌شود تا پیش از شروع تعمیر درباره ادامه کار تصمیم بگیرید. قیمت ثابت یا زمان قطعی تعمیر را نمی‌توان بدون عیب‌یابی اعلام کرد.

## کد خطا و راهنمای مدل

معنی کدهای خطا ممکن است با توجه به مدل و نسل دستگاه متفاوت باشد. هنگام تماس، کد خطا را دقیقاً همان‌طور که روی نمایشگر دیده می‌شود اعلام کنید و در صورت امکان از پلاک مشخصات دستگاه عکس بگیرید. از تعمیم یک کد خطا به همه مدل‌های این برند خودداری کنید.

## ثبت درخواست تعمیر در نیشابور

برای هماهنگی تعمیر دستگاه ${brand.nameFa} در محل مشتری در نیشابور با شماره ${siteConfig.phone} تماس بگیرید. نوع دستگاه، مدل و نشانه خرابی را اعلام کنید.`;
}

export default function BrandPage({ params }: Props) {
  const brand = brands.find((b) => b.slug === params.slug);
  if (!brand) notFound();

  const content = generateBrandContent(brand);
  const brandServices = services.filter((s) =>
    brand.appliances.some((a) => s.shortTitle.includes(a) || a.includes(s.shortTitle))
  );
  const servicesToShow = brandServices;
  const brandNameTerms = [brand.nameFa.toLocaleLowerCase('fa'), brand.nameEn.toLocaleLowerCase()];
  const brandArticles = blogPosts.filter((post) => {
    const searchableText = `${post.title} ${post.excerpt} ${post.content}`.toLocaleLowerCase();
    return brandNameTerms.some((term) => term && searchableText.includes(term));
  }).slice(0, 3);
  const applianceArticles = blogPosts
    .filter((post) => brand.appliances.some((appliance) => post.category.includes(appliance) || appliance.includes(post.category)))
    .filter((post) => !brandArticles.some((article) => article.slug === post.slug))
    .slice(0, 3);

  const faqSchema = brand.faqs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: brand.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  } : null;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `تعمیر لوازم خانگی ${brand.nameFa} در نیشابور`,
    description: `بررسی و تعمیر دستگاه‌های ${brand.nameFa} در نیشابور؛ ${brand.appliances.join('، ')}. هماهنگی خدمات در محل مشتری به‌صورت تلفنی.`,
    provider: {
      '@id': `${siteConfig.url}/#organization`,
    },
    brand: { '@type': 'Brand', name: brand.nameEn },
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
        const itemText = line.slice(2).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        currentList.push(itemText);
      } else if (line.match(/^\d+\.\s/)) {
        const itemText = line.replace(/^\d+\.\s/, '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        currentList.push(itemText);
      } else if (line.trim()) {
        flushList(i);
        const paraText = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        elements.push(
          <p key={i} className="mb-4 leading-loose text-muted-foreground" dangerouslySetInnerHTML={{ __html: paraText }} />
        );
      }
    });
    flushList(999);
    return elements;
  };

  return (
    <SiteLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}

      <div className="bg-muted/30 py-8">
        <div className="mx-auto max-w-7xl px-4">
          <Breadcrumbs
            items={[
              { name: 'خانه', href: '/' },
              { name: 'برندها', href: '/brands' },
              { name: brand.nameFa },
            ]}
          />
        </div>
      </div>

      <article className="mx-auto max-w-4xl px-4 py-8">
        <h1 className="mb-4 text-3xl font-bold text-navy">
          تعمیر {brand.nameFa} در نیشابور
        </h1>
        <p className="mb-6 text-lg text-muted-foreground">{brand.description}</p>

        <div className="mb-6 flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4">
          <Info className="h-5 w-5 shrink-0 text-amber-600" />
          <p className="text-sm text-amber-800">
            توجه: گلزاری یک مجموعه مستقل تعمیرات است و نمایندگی رسمی برند {brand.nameFa} نیست. خدمات در محل مشتری در نیشابور با هماهنگی تلفنی ارائه می‌شود. این صفحه صرفاً برای معرفی خدمات تعمیر مستقل است و ارتباطی با شرکت {brand.nameEn} ندارد.
          </p>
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

        <div className="mb-6 flex flex-wrap gap-2">
          {brand.appliances.map((a) => (
            <span key={a} className="rounded-full bg-turquoise/10 px-4 py-1.5 text-sm font-medium text-turquoise">
              {a}
            </span>
          ))}
        </div>

        <div className="prose-persian max-w-none">{renderContent()}</div>

        {brand.faqs.length > 0 && (
          <section className="my-10" aria-labelledby="brand-faq-heading">
            <h2 id="brand-faq-heading" className="mb-5 text-2xl font-bold text-navy">پرسش‌های متداول درباره تعمیر {brand.nameFa}</h2>
            <div className="space-y-4">
              {brand.faqs.map((faq, index) => (
                <details key={`${brand.slug}-faq-${index}`} className="rounded-lg border p-4">
                  <summary className="cursor-pointer font-semibold text-navy">{faq.q}</summary>
                  <p className="mt-3 leading-loose text-muted-foreground">{faq.a}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Related Services */}
        {servicesToShow.length > 0 && <section className="my-8">
          <h2 className="mb-4 text-2xl font-bold text-navy">خدمات تعمیر مرتبط</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {servicesToShow.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="flex items-center justify-between rounded-lg border p-4 transition hover:border-turquoise hover:shadow-sm"
              >
                <span className="text-sm font-medium">{s.title}</span>
                <ChevronLeft className="h-4 w-4 text-turquoise" />
              </Link>
            ))}
          </div>
        </section>}

        {(brandArticles.length > 0 || applianceArticles.length > 0) && (
          <section className="my-8" aria-labelledby="brand-guides-heading">
            <h2 id="brand-guides-heading" className="mb-4 text-2xl font-bold text-navy">
              راهنماهای مرتبط با {brand.nameFa} و دستگاه‌های آن
            </h2>
            {brandArticles.length > 0 && (
              <div className="mb-5">
                <h3 className="mb-3 text-lg font-semibold text-navy">مقاله‌های مرتبط با برند {brand.nameFa}</h3>
                <ul className="space-y-3">
                  {brandArticles.map((post) => (
                    <li key={post.slug} className="rounded-lg border p-4">
                      <Link href={`/blog/${post.slug}`} className="font-semibold text-turquoise hover:underline">
                        {post.title}
                      </Link>
                      <p className="mt-2 text-sm leading-7 text-muted-foreground">{post.excerpt}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {applianceArticles.length > 0 && (
              <div>
                <h3 className="mb-3 text-lg font-semibold text-navy">راهنمای عیب‌یابی دستگاه‌های مرتبط</h3>
                <ul className="space-y-3">
                  {applianceArticles.map((post) => (
                    <li key={post.slug} className="rounded-lg border p-4">
                      <Link href={`/blog/${post.slug}`} className="font-semibold text-turquoise hover:underline">
                        {post.title}
                      </Link>
                      <p className="mt-2 text-sm leading-7 text-muted-foreground">{post.excerpt}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}

        {/* Other Brands */}
        <section className="my-8">
          <h2 className="mb-4 text-2xl font-bold text-navy">برندهای دیگر</h2>
          <div className="flex flex-wrap gap-2">
            {brands
              .filter((b) => b.slug !== brand.slug)
              .map((b) => (
                <Link
                  key={b.slug}
                  href={`/brands/${b.slug}`}
                  className="rounded-full border px-4 py-2 text-sm font-medium transition hover:border-turquoise hover:text-turquoise"
                >
                  {b.nameFa}
                </Link>
              ))}
          </div>
        </section>

        <ContactCTA
          title={`لوازم خانگی ${brand.nameFa} شما نیاز به تعمیر دارد؟`}
          description="برای هماهنگی مراجعه تعمیرکار به محل شما در نیشابور، نوع دستگاه، مدل و نشانه خرابی را تلفنی اعلام کنید."
        />
      </article>
    </SiteLayout>
  );
}
