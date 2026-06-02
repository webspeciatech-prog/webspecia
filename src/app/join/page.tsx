import type { Metadata } from 'next';
import JoinPageClient from './JoinPageClient';

export const metadata: Metadata = {
  title: 'Join Webspecia — Careers',
  description: 'Join Webspecia — India\'s AI-first growth marketing agency. We\'re hiring growth hackers, data engineers, and creative strategists who want to shape the future of marketing.',
};

export default function JoinPage() {
  return <JoinPageClient />;
}
