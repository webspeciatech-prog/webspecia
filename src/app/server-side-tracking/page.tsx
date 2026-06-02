import type { Metadata } from 'next';
import ServerTrackingPageClient from './ServerTrackingPageClient';

export const metadata: Metadata = {
  title: 'Server Side Tracking — Webspecia',
  description: 'Capture 100% of conversions with server-side tracking. Bypass iOS restrictions, ad blockers, and cookie limits. Set up GA4, Meta CAPI, and GTM Server in days.',
};

export default function ServerSideTrackingPage() {
  return <ServerTrackingPageClient />;
}
