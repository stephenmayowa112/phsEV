import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import MotionProvider from '@/components/MotionProvider';
import JsonLd from '@/components/JsonLd';
import { getOrganizationSchema, getWebSiteSchema, SITE_URL } from '@/lib/seo';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Blaupunkt EV Chargers and Power Stations in Nigeria | PHS Energy',
    template: '%s',
  },
  description:
    'Official Blaupunkt EV distributor in Nigeria. AC home chargers, DC fast chargers and portable power stations, with installation in Lagos, Abuja and beyond.',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'Blaupunkt EV Chargers and Power Stations in Nigeria | PHS Energy',
    description:
      'Official Blaupunkt EV distributor in Nigeria. AC home chargers, DC fast chargers and portable power stations, with installation in Lagos, Abuja and beyond.',
    type: 'website',
    siteName: 'PHS Energy',
    locale: 'en_NG',
    url: SITE_URL,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'PHS Energy - Official Blaupunkt EV Distributor in Nigeria',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blaupunkt EV Chargers and Power Stations in Nigeria | PHS Energy',
    description:
      'Official Blaupunkt EV distributor in Nigeria. AC home chargers, DC fast chargers and portable power stations, with installation in Lagos, Abuja and beyond.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-NG"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link
          rel="preconnect"
          href="https://res.cloudinary.com"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <link
          rel="preload"
          as="image"
          href="https://res.cloudinary.com/dkkyvnhhg/video/upload/so_0,w_1280,c_limit,q_auto:eco,f_jpg/gemini_generated_video_659a6519_bdemiv.jpg"
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-white text-[#0B1220] antialiased selection:bg-[#0A54E1] selection:text-white"
      >
        <JsonLd data={[getOrganizationSchema(), getWebSiteSchema()]} />
        <MotionProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
