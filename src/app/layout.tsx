import type { Metadata } from 'next';
import { Inter, Syne } from 'next/font/google';
import './globals.css';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import CursorGlow from '../components/effects/CursorGlow';
import ScrollProgress from '../components/effects/ScrollProgress';
import LoadingScreen from '../components/effects/LoadingScreen';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: {
    default: 'Webspecia — AI-Powered Growth Marketing Agency',
    template: '%s | Webspecia',
  },
  description:
    'Webspecia is India\'s premier AI-powered growth marketing agency. We deliver Google Ads, SEO, Server-Side Tracking, CRM, and WhatsApp API solutions that generate measurable revenue.',
  keywords: [
    'AI marketing agency',
    'Google Ads India',
    'server side tracking',
    'first party data',
    'CRM automation',
    'WhatsApp API',
    'digital marketing agency',
    'AI visibility',
    'Webspecia',
  ],
  authors: [{ name: 'Webspecia' }],
  creator: 'Webspecia',
  metadataBase: new URL('https://webspecia.com'),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://webspecia.com',
    siteName: 'Webspecia',
    title: 'Webspecia — AI-Powered Growth Marketing Agency',
    description:
      'Discover lost revenue, AI visibility gaps, and competitors capturing your customers. 13+ years | 200+ brands | ₹22Cr+ revenue generated.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Webspecia — AI-Powered Growth Marketing Agency',
    description: 'AI-first growth marketing. Google Ads, SEO, CRM, Server-Side Tracking & more.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${syne.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col antialiased overflow-x-hidden">
        <LoadingScreen />
        <CursorGlow />
        <ScrollProgress />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
