import type { Metadata } from 'next';
import CaseStudiesPageClient from './CaseStudiesPageClient';

export const metadata: Metadata = {
  title: 'Case Studies — Real Results',
  description: 'Explore how Webspecia has delivered 340% ROAS improvements, 5x lead volume, and ₹18Cr+ pipelines for brands across e-commerce, SaaS, real estate, and healthcare.',
};

export default function CaseStudiesPage() {
  return <CaseStudiesPageClient />;
}
