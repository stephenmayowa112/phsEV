import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import JsonLd from '@/components/JsonLd';
import { getOrganizationSchema, getWebSiteSchema, SITE_URL } from '@/lib/seo';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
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
  openGraph: {
    title: 'Blaupunkt EV Chargers and Power Stations in Nigeria | PHS Energy',
    description:
      'Official Blaupunkt EV distributor in Nigeria. AC home chargers, DC fast chargers and portable power stations, with installation in Lagos, Abuja and beyond.',
    type: 'website',
    siteName: 'PHS Energy',
    locale: 'en_NG',
    url: SITE_URL,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blaupunkt EV Chargers and Power Stations in Nigeria | PHS Energy',
    description:
      'Official Blaupunkt EV distributor in Nigeria. AC home chargers, DC fast chargers and portable power stations, with installation in Lagos, Abuja and beyond.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-NG"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-white text-[#0B1220] antialiased selection:bg-[#0A54E1] selection:text-white"
      >
        <JsonLd data={[getOrganizationSchema(), getWebSiteSchema()]} />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
