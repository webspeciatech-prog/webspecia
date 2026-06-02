import type { Metadata } from 'next';
import WhatsAppPageClient from './WhatsAppPageClient';

export const metadata: Metadata = {
  title: 'WhatsApp Business API — Webspecia',
  description: 'Turn WhatsApp into your highest-converting channel. Automate broadcasts, chatbots, and CRM sync with Webspecia\'s WhatsApp API integration service.',
};

export default function WhatsAppAPIPage() {
  return <WhatsAppPageClient />;
}
