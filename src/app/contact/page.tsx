import type { Metadata } from 'next';
import ContactPageClient from './ContactPageClient';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Webspecia. Book a free strategy call, send us a message, or connect via WhatsApp. We respond within 24 hours.',
};

export default function ContactPage() {
  return <ContactPageClient />;
}
