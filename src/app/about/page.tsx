import type { Metadata } from 'next';
import AboutPageClient from './AboutPageClient';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Webspecia — India\'s AI-first growth marketing agency with 13+ years of experience, 200+ brands served, and ₹22Cr+ in revenue generated for clients.',
};

export default function AboutPage() {
  return <AboutPageClient />;
}
