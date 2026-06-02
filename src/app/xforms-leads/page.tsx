import type { Metadata } from 'next';
import XformsPageClient from './XformsPageClient';

export const metadata: Metadata = {
  title: 'Xforms for Leads — Webspecia',
  description: 'Capture, qualify, and route leads automatically with Xforms — Webspecia\'s intelligent lead form system built for maximum conversion.',
};

export default function XformsLeadsPage() {
  return <XformsPageClient />;
}
