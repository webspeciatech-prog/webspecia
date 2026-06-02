import type { Metadata } from 'next';
import BookPageClient from './BookPageClient';

export const metadata: Metadata = {
  title: 'Book a Free Strategy Call',
  description: 'Schedule a free 30-minute strategy call with Webspecia. We\'ll audit your AI visibility, identify revenue gaps, and build a growth roadmap tailored to your business.',
};

export default function BookStrategyCallPage() {
  return <BookPageClient />;
}
