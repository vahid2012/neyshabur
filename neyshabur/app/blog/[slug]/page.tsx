import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Calendar, Clock, User, Phone, ChevronLeft } from 'lucide-react';
import { SiteLayout } from '@/components/site-layout';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { ContactCTA } from '@/components/contact-cta';
import { blogPosts } from '@/lib/blog-posts';
import { services } from '@/lib/services';
import { siteConfig } from '@/lib/site-config';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { blogImageMap } from '@/lib/images';

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `https://neyshabur-repair.ir/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.updated,
      authors: [post.author],
    },
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const relatedPosts = blogPosts
    .filter((p) => p.category === post.category && p.slug !== post.slug)
    .slice(0, 3);
  const fallbackPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const postsToShow = relatedPosts.length > 0 ? relatedPosts : fallbackPosts;

  const relatedServiceSlugs: Record<string, string[]> = {
    'یخچال و فریزر': ['repair-fridge-freezer'],
    'لباسشویی': ['repair-washing-machine'],
    'ظرفشویی': ['repair-dishwasher'],
    'تلویزیون': ['repair-tv'],
    'کولر گازی': ['repair-air-conditioner'],
    'ایمنی': ['repair-small-appliances', 'repair-stove-oven', 'repair-microwave'],
    'راهنمای خرید': ['repair-all-home-appliances'],
  };
  const preferredSlugs = relatedServiceSlugs[post.category] ?? ['repair-all-home-appliances'];
  const relatedServices = preferredSlugs
    .map((slug) => services.find((service) => service.slug === slug))
    .filter((service): service is (typeof services)[number] => Boolean(service));

  const earlyCallout = {
    'why-fridge-not-cooling': {
      title: 'تعمیر یخچال در نیشابور',
      description: 'اگر یخچال یا فریزر به‌اندازه کافی خنک نمی‌کند و بررسی‌های ساده مشکل را برطرف نکرده است، برای هماهنگی بررسی در محل تماس بگیرید. برند، مدل و وضعیت سرمای فریزر را اعلام کنید.',
      service: 'repair-fridge-freezer',
      link: 'جزئیات تعمیر یخچال و فریزر',
    },
    'washing-machine-not-draining': {
      title: 'تعمیر لباسشویی در نیشابور',
      description: 'اگر آب لباسشویی تخلیه نمی‌شود یا خطا پس از بررسی فیلتر و شلنگ باقی مانده است، برای هماهنگی بررسی دستگاه تماس بگیرید. برند، مدل و کد خطا را اعلام کنید.',
      service: 'repair-washing-machine',
      link: 'جزئیات تعمیر لباسشویی',
    },
    'washing-machine-vibration': {
      title: 'بررسی لرزش لباسشویی در نیشابور',
      description: 'اگر لرزش شدید با ترازکردن دستگاه و توزیع دوباره لباس‌ها ادامه دارد، برای هماهنگی بررسی فنی در محل تماس بگیرید. زمان و مرحله بروز لرزش را توضیح دهید.',
      service: 'repair-washing-machine',
      link: 'جزئیات تعمیر لباسشویی',
    },
    'lg-washing-machine-problems': {
      title: 'تعمیر لباسشویی در نیشابور',
      description: 'اگر ایراد لباسشویی ال جی با بررسی دفترچه و موارد ساده برطرف نشده است، برای هماهنگی بررسی دستگاه تماس بگیرید. مدل و کد خطا را هنگام تماس اعلام کنید.',
      service: 'repair-washing-machine',
      link: 'جزئیات تعمیر لباسشویی',
    },
  }[post.slug];

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.updated,
    mainEntityOfPage: `https://neyshabur-repair.ir/blog/${post.slug}`,
    inLanguage: 'fa-IR',
    author: { '@type': 'Organization', name: post.author, url: siteConfig.url },
    publisher: { '@id': `${siteConfig.url}/#localbusiness` },
  };

  const renderContent = () => {
    const renderInline = (value: string): React.ReactNode =>
      value.split(/(\\*\\*.*?\\*\\*)/g).map((part, index) =>
        part.startsWith('**') && part.endsWith('**')
          ? <strong key={index}>{part.slice(2, -2)}</strong>
          : part
      );
    const lines = post.content.split('\n');
    const elements: React.ReactNode[] = [];

    lines.forEach((line, i) => {
      if (line.startsWith('## ')) {
        elements.push(<h2 key={i} className="mt-8 mb-3 text-xl font-bold text-navy">{line.slice(3)}</h2>);
      } else if (line.startsWith('### ')) {
        elements.push(<h3 key={i} className="mt-6 mb-2 text-lg font-semibold text-navy-light">{line.slice(4)}</h3>);
      } else if (line.startsWith('- ')) {
        elements.push(
          <li key={i} className="mb-1 list-disc pr-6 text-muted-foreground">{line.slice(2)}</li>
        );
      } else if (line.match(/^\d+\.\s/)) {
        elements.push(
          <li key={i} className="mb-2 list-decimal pr-6 text-muted-foreground">{renderInline(line.replace(/^\d+\.\s/, ''))}</li>
        );
      } else if (line.trim()) {
        elements.push(
          <p key={i} className="mb-4 leading-loose text-muted-foreground">{renderInline(line)}</p>
        );
      }
    });

    // Preserve ordered and unordered list semantics in the rendered article.
    const result: React.ReactNode[] = [];
    let listBuffer: React.ReactNode[] = [];
    let listType: 'ul' | 'ol' | null = null;

    const flushList = (key: string) => {
      if (listBuffer.length === 0 || !listType) return;
      const ListTag = listType;
      result.push(<ListTag key={key} className="mb-4 space-y-1 pr-4">{listBuffer}</ListTag>);
      listBuffer = [];
      listType = null;
    };

    elements.forEach((el, i) => {
      const className = el && typeof el === 'object' && 'props' in el ? el.props.className : '';
      const nextListType = className?.includes('list-decimal')
        ? 'ol'
        : className?.includes('list-disc')
          ? 'ul'
          : null;

      if (nextListType) {
        if (listType && listType !== nextListType) flushList(`list-${i}`);
        listType = nextListType;
        listBuffer.push(el);
      } else {
        flushList(`list-${i}`);
        result.push(el);
      }
    });
    flushList('list-end');
    return result;
  };

  return (
    <SiteLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      <div className="bg-muted/30 py-8">
        <div className="mx-auto max-w-7xl px-4">
          <Breadcrumbs
            items={[
              { name: 'خانه', href: '/' },
              { name: 'وبلاگ', href: '/blog' },
              { name: post.title.slice(0, 30) + '...' },
            ]}
          />
        </div>
      </div>

      <article className="mx-auto max-w-3xl px-4 py-8">
        <span className="text-sm font-semibold text-turquoise">{post.category}</span>
        <h1 className="mt-2 mb-4 text-3xl font-bold text-navy">{post.title}</h1>

        <div className="mb-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <User className="h-4 w-4" /> {post.author}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="h-4 w-4" /> {post.date}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" /> {post.readTime}
          </span>
        </div>

        {blogImageMap[post.slug] && (
          <div className="relative mb-6 h-56 overflow-hidden rounded-xl sm:h-72">
            <Image
              src={blogImageMap[post.slug]}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        <p className="mb-6 border-r-4 border-turquoise pr-4 text-lg italic text-muted-foreground">
          {post.excerpt}
        </p>

        {earlyCallout && (
          <div className="mb-7 rounded-xl border border-turquoise/30 bg-muted/40 p-5">
            <h2 className="mb-2 text-lg font-bold text-navy">{earlyCallout.title}</h2>
            <p className="mb-3 leading-7 text-muted-foreground">{earlyCallout.description}</p>
            <div className="flex flex-wrap items-center gap-4">
              <a href={siteConfig.phoneUrl} className="inline-flex items-center gap-2 rounded-lg bg-turquoise px-5 py-2.5 font-semibold text-white">
                <Phone className="h-4 w-4" /> تماس با گلزاری: {siteConfig.phone}
              </a>
              <Link href={`/services/${earlyCallout.service}`} className="font-semibold text-turquoise hover:underline">
                {earlyCallout.link}
              </Link>
            </div>
          </div>
        )}

        {post.slug === 'dishwasher-error-codes' && (
          <div className="mb-7 rounded-xl border border-turquoise/30 bg-muted/40 p-5">
            <h2 className="mb-2 text-lg font-bold text-navy">تعمیر ظرفشویی در نیشابور</h2>
            <p className="mb-3 leading-7 text-muted-foreground">
              اگر ارور ظرفشویی پس از بررسی دفترچه باقی مانده است، برای هماهنگی بررسی دستگاه در محل،
              برند، مدل و کد خطا را تلفنی اعلام کنید.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a href={siteConfig.phoneUrl} className="inline-flex items-center gap-2 rounded-lg bg-turquoise px-5 py-2.5 font-semibold text-white">
                <Phone className="h-4 w-4" /> تماس با گلزاری: {siteConfig.phone}
              </a>
              <Link href="/services/repair-dishwasher" className="font-semibold text-turquoise hover:underline">
                جزئیات خدمات تعمیر ظرفشویی
              </Link>
            </div>
          </div>
        )}

        <div className="prose-persian max-w-none">{renderContent()}</div>

        {/* CTA */}
        <div className="my-8 rounded-xl bg-navy p-6 text-center text-white">
          <h3 className="mb-2 text-xl font-bold">نیاز به تعمیر حرفه‌ای دارید؟</h3>
          <p className="mb-4 text-white/90">با گلزاری در نیشابور تماس بگیرید.</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href={siteConfig.phoneUrl}
              className="flex items-center justify-center gap-2 rounded-lg bg-turquoise px-5 py-2.5 font-semibold text-white"
            >
              <Phone className="h-4 w-4" /> تماس فوری گلزاری
            </a>
          </div>
        </div>

        {/* Related Services */}
        <section className="my-8">
          <h2 className="mb-4 text-2xl font-bold text-navy">خدمات مرتبط با این مقاله</h2>
          <div className="flex flex-wrap gap-2">
            {relatedServices.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="rounded-full border px-4 py-2 text-sm font-medium transition hover:border-turquoise hover:text-turquoise"
              >
                {s.shortTitle}
              </Link>
            ))}
          </div>
        </section>

        {/* Related Posts */}
        <section className="my-8">
          <h2 className="mb-4 text-2xl font-bold text-navy">مقالات مرتبط</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {postsToShow.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`}>
                <Card className="group h-full overflow-hidden transition hover:shadow-md hover:border-turquoise">
                  {blogImageMap[p.slug] && (
                    <div className="relative h-28 overflow-hidden">
                      <Image
                        src={blogImageMap[p.slug]}
                        alt={p.title}
                        fill
                        className="object-cover transition duration-300 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <CardHeader>
                    <span className="text-xs font-semibold text-turquoise">{p.category}</span>
                    <CardTitle className="text-sm group-hover:text-turquoise">{p.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">{p.excerpt}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </SiteLayout>
  );
}
