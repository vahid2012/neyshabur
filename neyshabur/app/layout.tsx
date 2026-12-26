import './globals.css';
import type { Metadata } from 'next';
import { Vazirmatn } from 'next/font/google';

const vazirmatn = Vazirmatn({
  subsets: ['arabic', 'latin'],
  variable: '--font-vazirmatn',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://neyshabur-repair.ir'),
  title: {
    default: 'تعمیر لوازم خانگی گلزاری در نیشابور',
    template: '%s | تعمیرات گلزاری نیشابور',
  },
  description:
    'تعمیر لوازم خانگی در نیشابور؛ بررسی و هماهنگی تعمیر یخچال، لباسشویی، ظرفشویی، تلویزیون، کولر گازی، اجاق گاز و سایر لوازم خانگی. تماس: 09350844349',
  keywords: [
    'تعمیر لوازم خانگی نیشابور',
    'تعمیر یخچال نیشابور',
    'تعمیر لباسشویی نیشابور',
    'تعمیرات گلزاری',
    'تعمیر ظرفشویی نیشابور',
    'تعمیر تلویزیون نیشابور',
    'تعمیر کولر گازی نیشابور',
  ],
  authors: [{ name: 'گلزاری' }],
  creator: 'گلزاری',
  openGraph: {
    type: 'website',
    locale: 'fa_IR',
    url: 'https://neyshabur-repair.ir',
    siteName: 'تعمیر لوازم خانگی گلزاری',
    title: 'تعمیر لوازم خانگی گلزاری در نیشابور',
    description:
      'تعمیر لوازم خانگی در نیشابور و مناطق تحت پوشش؛ بررسی مشکل دستگاه و هماهنگی هزینه و شیوه انجام تعمیر.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'تعمیر لوازم خانگی گلزاری در نیشابور',
    description: 'تعمیر لوازم خانگی در نیشابور و مناطق تحت پوشش',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <meta
          name="google-site-verification"
          content="HZhP16ZXMP1qQeVXUf_xJIkXcuoiUpikfcwn81kEf4c"
        />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              '@id': 'https://neyshabur-repair.ir/#localbusiness',
              name: 'تعمیر لوازم خانگی گلزاری',
              telephone: '+989350844349',
              url: 'https://neyshabur-repair.ir',
              areaServed: {
                '@type': 'City',
                name: 'نیشابور',
                containedInPlace: {
                  '@type': 'AdministrativeArea',
                  name: 'خراسان رضوی',
                },
              },
              description:
                'تعمیر لوازم خانگی در نیشابور و مناطق تحت پوشش',
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+989350844349',
                contactType: 'customer service',
                availableLanguage: ['fa-IR'],
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'تعمیر لوازم خانگی گلزاری',
              url: 'https://neyshabur-repair.ir',
              inLanguage: 'fa-IR',
              publisher: { '@id': 'https://neyshabur-repair.ir/#localbusiness' },
            }),
          }}
        />
      </head>
      <body className={vazirmatn.variable}>
        <div className="font-sans">{children}</div>
      </body>
    </html>
  );
}
