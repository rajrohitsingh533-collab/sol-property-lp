import type { Metadata, Viewport } from 'next';
import { Inter, Cormorant_Garamond } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-display',
});

const siteUrl = 'https://sol-levante.example.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'SOL Levante — A First-of-Its-Kind Wellness Community in JVT',
    template: '%s | SOL Levante',
  },
  description:
    'Discover SOL Levante in Jumeirah Village Triangle — a sanctuary of balance and connection by SOL Properties. Studio, 1 BR, 1 BR + Study, and 2.5 BR + Study residences with handover Q3 2028.',
  keywords: [
    'SOL Levante',
    'SOL Properties',
    'Jumeirah Village Triangle',
    'JVT apartments',
    'Dubai real estate',
    'wellness community',
    'off-plan Dubai',
  ],
  authors: [{ name: 'SOL Properties' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'SOL Levante',
    title: 'SOL Levante — A First-of-Its-Kind Wellness Community in JVT',
    description:
      'Rise to a new lifestyle at SOL Levante. A sanctuary of balance and connection in Jumeirah Village Triangle, Dubai.',
    images: [
      {
        url: '/images/bhk-2-5-living.webp',
        width: 1024,
        height: 682,
        alt: 'SOL Levante residence interior',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SOL Levante — Wellness Community in JVT',
    description: 'Rise to a new lifestyle in Jumeirah Village Triangle, Dubai.',
    images: ['/images/bhk-2-5-living.webp'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export const viewport: Viewport = {
  themeColor: '#f8f6f2',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
