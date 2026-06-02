import { NavLink, Stat, Service, FAQ, Certification, WhyUs, CaseStudy, HeroFeature } from '../types';

// ===== Navigation Data =====
export const navLinks: NavLink[] = [
  {
    label: 'The Company',
    dropdown: [
      { label: 'About Us',       href: '/about',        icon: '🏢' },
      { label: 'Contact Us',     href: '/contact',      icon: '📞' },
      { label: 'Join Us',        href: '/join',         icon: '🚀' },
    ],
  },
  {
    label: 'Solutions',
    dropdown: [
      { label: 'WhatsApp API',         href: '/whatsapp-api',          icon: '💬' },
      { label: 'Xforms for Leads',     href: '/xforms-leads',          icon: '📋' },
      { label: 'Server Side Tracking', href: '/server-side-tracking',  icon: '📡' },
    ],
  },
  { label: 'Case Studies', href: '/case-studies' },
];

// ===== Stats =====
export const stats: Stat[] = [
  { value: 13,  suffix: '+', label: 'Years of Industry Experience', icon: 'experience', color: 'violet' },
  { value: 200, suffix: '+', label: 'Clients in 16+ Countries',      icon: 'clients', color: 'cyan'   },
  { value: 3,   suffix: ' Cr+', prefix: '₹', label: 'Spent on Google Ads', icon: 'spend', color: 'violet' },
  { value: 22,  suffix: ' Cr+', prefix: '₹', label: 'Revenue Generated',   icon: 'revenue', color: 'cyan' },
  { value: 'Data-Driven', suffix: '', label: 'Conversion Optimisation', icon: 'conversion', color: 'violet' },
  { value: 'CRM Automation', suffix: '', label: 'Automation Experts',  icon: 'automation', color: 'cyan' },
];

// ===== Services =====
export const services: Service[] = [
  {
    icon: '📊',
    title: 'Google Ads',
    desc: 'ROI-focused ad campaigns across search, display, and YouTube.',
    color: 'violet',
    tags: ['PPC', 'Search', 'Display', 'Shopping'],
  },
  {
    icon: '🔍',
    title: 'SEO & Content',
    desc: 'Rank higher, drive traffic, and win trust with smart SEO strategies.',
    color: 'cyan',
    tags: ['On-Page', 'Technical', 'Content', 'Link Building'],
  },
  {
    icon: '🤝',
    title: 'CRM Consultation',
    desc: 'We help you streamline sales, marketing, and support with Zoho.',
    color: 'violet',
    tags: ['Zoho', 'HubSpot', 'Pipelines', 'Automation'],
  },
  {
    icon: '💻',
    title: 'Website Development',
    desc: 'Landing pages & full websites built for speed, UX, and conversion.',
    color: 'cyan',
    tags: ['React', 'Next.js', 'CMS', 'Shopify'],
  },
  {
    icon: '📡',
    title: 'Server Side Tracking',
    desc: 'Set up Google Tag Manager, GA4, Meta Pixel, and server-side tracking.',
    color: 'violet',
    tags: ['GTM Server', 'GA4', 'Meta CAPI', 'Segment'],
  },
  {
    icon: '🔑',
    title: 'First-Party Data Setup',
    desc: 'Track users accurately in a privacy-first world with server-side data.',
    color: 'cyan',
    tags: ['CDP', 'Segment', 'Pixel', 'Consent'],
  },
  {
    icon: '⚙️',
    title: 'CRM Development',
    desc: 'Custom Zoho CRM automation, lead routing, and reporting dashboards.',
    color: 'violet',
    tags: ['Zoho', 'Odoo', 'Custom API', 'Workflows'],
  },
  {
    icon: '💬',
    title: 'WhatsApp API',
    desc: 'Send templates, automate replies & boost conversions with WhatsApp.',
    color: 'cyan',
    tags: ['Cloud API', 'Automation', 'Chatbot', 'Broadcast'],
  },
];

// ===== FAQs =====
export const faqs: FAQ[] = [
  {
    q: 'What makes Webspecia different from other digital marketing agencies?',
    a: "We combine AI-first thinking with 13+ years of hands-on performance marketing. We don't just run ads — we build complete data ecosystems that let you see, understand, and capture every revenue opportunity. Our server-side tracking and first-party data setup means your campaigns keep working even as privacy regulations tighten.",
  },
  {
    q: 'What is Server Side Tracking and why do I need it?',
    a: 'Server-side tracking sends conversion data directly from your server to ad platforms, bypassing browser-based blockers, iOS restrictions, and cookie limitations. This means you capture up to 40% more conversion data that you\'re currently missing — leading to better campaign optimization and lower CPAs.',
  },
  {
    q: 'How does the AI visibility score work?',
    a: 'AI models like ChatGPT, Gemini, and Perplexity are becoming the new search engines. We audit how visible your business is to these AI systems, identify gaps your competitors are exploiting, and build a content strategy that makes your brand the authoritative answer AI gives to your customers.',
  },
  {
    q: 'How long before I see results?',
    a: 'Paid campaigns typically show traction within 2–4 weeks. SEO and organic channels build over 3–6 months. Server-side tracking improvements are visible within days of implementation. We provide weekly performance reports so you always know exactly what\'s happening.',
  },
  {
    q: 'Do you work with businesses outside India?',
    a: 'Yes. While we\'re headquartered in India, we work with brands across the US, UK, UAE, and Southeast Asia. Our team operates across time zones and our digital-first setup means geography is never a barrier.',
  },
  {
    q: 'What industries do you specialize in?',
    a: 'We have deep expertise in e-commerce, SaaS, healthcare, real estate, fintech, and D2C brands. Our 200+ client portfolio spans 15+ industries, giving us benchmarks and proven playbooks that most single-vertical agencies simply don\'t have.',
  },
];

// ===== Certifications =====
export const certifications: Certification[] = [
  { name: 'Google Partner',  icon: '🔵', desc: 'Premier Google Partner',  color: '#4285F4' },
  { name: 'Meta',            icon: '🟣', desc: 'Meta Business Partner',   color: '#0081FB' },
  { name: 'Zoho',            icon: '🟠', desc: 'Zoho Authorized Partner', color: '#F4A61C' },
  { name: 'Shopify',         icon: '🟢', desc: 'Shopify Partner',         color: '#95BF47' },
  { name: 'Segment',         icon: '🔴', desc: 'Segment Certified',       color: '#52BD95' },
  { name: 'Odoo',            icon: '🟤', desc: 'Odoo Certified Partner',  color: '#A24689' },
];

// ===== Clients (brand names) =====
export const clients: string[] = [
  'TechMahindra', 'Nykaa', 'Swiggy', 'PolicyBazaar', 'Paytm', 'Flipkart',
  'HDFC Bank', 'Mamaearth', 'HealthKart', 'Droom', 'Urban Company', 'OYO',
  'Boat', 'Sugar Cosmetics', 'WakeFit', 'Licious', 'Vedix', 'Heads Up For Tails',
];

// ===== Why Choose Us Features =====
export const whyUs: WhyUs[] = [
  {
    icon: '🧠',
    title: 'AI-First Strategy',
    desc: 'We build marketing systems that are visible to AI models — the new search engines your customers use.',
  },
  {
    icon: '📊',
    title: '100% Data Transparency',
    desc: 'Every rupee tracked. Real-time dashboards. No black boxes. You always know exactly what\'s working.',
  },
  {
    icon: '🔒',
    title: 'Privacy-Compliant by Default',
    desc: 'First-party data, server-side tracking, and consent frameworks built-in from day one.',
  },
  {
    icon: '⚡',
    title: 'Speed to Market',
    desc: 'From strategy to live campaign in 7 days. Rapid iteration based on real performance data.',
  },
  {
    icon: '🌐',
    title: 'Full-Stack Growth',
    desc: 'Ads, SEO, CRM, tracking, web dev — one team, one source of truth, zero coordination friction.',
  },
  {
    icon: '🏆',
    title: '13+ Years Proven',
    desc: '₹22Cr+ in revenue generated for clients. Not theory — battle-tested playbooks that scale.',
  },
];

// ===== Case Studies =====
export const caseStudies: CaseStudy[] = [
  {
    client:   'D2C Beauty Brand',
    industry: 'E-commerce',
    result:   '340% ROAS improvement in 90 days',
    metric1:  { label: 'Revenue Growth', value: '₹2.4Cr' },
    metric2:  { label: 'CPA Reduction',  value: '62%' },
    tags:     ['Google Ads', 'Server Tracking', 'CRM'],
    color:    'violet',
  },
  {
    client:   'SaaS Fintech Startup',
    industry: 'SaaS / Fintech',
    result:   '5x lead volume with same budget',
    metric1:  { label: 'Qualified Leads', value: '1,200/mo' },
    metric2:  { label: 'CAC Reduced',     value: '48%' },
    tags:     ['SEO', 'Google Ads', 'CRM'],
    color:    'cyan',
  },
  {
    client:   'Real Estate Developer',
    industry: 'Real Estate',
    result:   '₹18Cr pipeline in 6 months',
    metric1:  { label: 'Site Visits',  value: '4,200+' },
    metric2:  { label: 'Booking Rate', value: '18%' },
    tags:     ['Meta Ads', 'WhatsApp API', 'Tracking'],
    color:    'violet',
  },
  {
    client:   'Healthcare Chain',
    industry: 'Healthcare',
    result:   'AI visibility tripled in 4 months',
    metric1:  { label: 'Organic Traffic', value: '+280%' },
    metric2:  { label: 'AI Mentions',     value: '+420%' },
    tags:     ['SEO', 'AI Visibility', 'Content'],
    color:    'cyan',
  },
];

// ===== Hero Features =====
export const heroFeatures: HeroFeature[] = [
  { icon: '🎯', label: 'AI Visibility Score' },
  { icon: '📊', label: 'Competitor Analysis' },
  { icon: '💡', label: 'Revenue Opportunity Insights' },
];
