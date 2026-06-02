'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { 
  ArrowRight, 
  MessageCircle, 
  CheckCircle2, 
  BarChart3, 
  Users, 
  ChevronDown, 
  ShoppingBag, 
  ShieldCheck, 
  Percent, 
  Calendar,
  Layers,
  ChevronRight
} from 'lucide-react';
import { Badge } from '../../components/ui';
import CTABanner from '../../components/sections/CTABanner';

// Custom SVG Icons
function GreenTickIcon() {
  return (
    <svg className="w-5 h-5 text-green-500 fill-green-500/10 flex-shrink-0" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

const stats = [
  { value: '98%', label: 'Message Open Rate', desc: 'Outperforms email by 5x.', color: 'violet' },
  { value: '3x', label: 'Higher Conversion vs Email', desc: 'Engage customers instantly.', color: 'cyan' },
  { value: '80%', label: 'Customers Prefer WhatsApp', desc: 'The default app for communication.', color: 'violet' },
  { value: '175+', label: 'Countries Supported', desc: 'Reach a global audience seamlessly.', color: 'cyan' }
];

const mainFeatures = [
  {
    icon: Percent,
    title: '98%+ Open Rate',
    desc: 'Massively outperform emails and SMS with interactive, media-rich templates that reach your users instantly.',
    color: 'violet'
  },
  {
    icon: CheckCircle2,
    title: 'Verified Green-Tick',
    desc: 'Build instant brand authority and user trust with official Meta business verification and custom brand logo.',
    color: 'cyan'
  },
  {
    icon: BarChart3,
    title: 'Live Campaign Tracking',
    desc: 'Get end-to-end full-funnel visibility with Google Analytics 4 (GA4) and native CRM tracking for every message sent.',
    color: 'violet'
  }
];

const useCases = [
  { 
    icon: Users, 
    title: 'Lead Qualification', 
    highlight: 'Auto-opt-ins + chatbot flows', 
    desc: 'Pre-qualify cold prospects and capture clean verified lead data before passing to sales agents.' 
  },
  { 
    icon: Calendar, 
    title: 'Appointment Reminders', 
    highlight: 'Reduce no-shows by up to 45%', 
    desc: 'Automated 1-click confirmation templates allow customers to reschedule or confirm directly inside chat.' 
  },
  { 
    icon: Layers, 
    title: 'Order Updates', 
    highlight: 'Deliver status, invoices & alerts', 
    desc: 'Push automatic post-purchase delivery statuses, PDF invoices, and real-time shipping alerts.' 
  },
  { 
    icon: MessageCircle, 
    title: 'Support Automation', 
    highlight: 'FAQs + instant agent routing', 
    desc: 'Handle 80% of repetitive support issues instantly with AI bots, and route complex cases to live staff.' 
  },
  { 
    icon: ShieldCheck, 
    title: 'Post-Purchase Surveys', 
    highlight: 'Trigger reviews & NPS feedback', 
    desc: 'Gather customer feedback automatically right after delivery, boosting search listing ratings.' 
  }
];

const faqs = [
  {
    q: 'What is the WhatsApp Cloud API?',
    a: 'The WhatsApp Cloud API is a developer-focused API hosted by Meta that allows businesses of all sizes to send and receive messages at scale, deploy automated AI chatbot flows, and connect WhatsApp with CRMs, databases, and e-commerce stores.'
  },
  {
    q: 'How is the Cloud API different from WhatsApp Business App?',
    a: 'While the free WhatsApp Business App is limited to single device logins and manual responses, the Cloud API supports multi-agent dashboards, unlimited team seats, automated broadcast tools to message 10,000+ users, and official green-tick verification.'
  },
  {
    q: 'Can I send marketing campaigns using the Cloud API?',
    a: 'Yes! You can send broadcast announcements, promotional discounts, abandoned cart flows, and newsletter updates. Every outbound template requires Meta approval, which our setup team manages and gets approved for you in minutes.'
  },
  {
    q: 'How do I integrate WhatsApp with my CRM?',
    a: 'We set up secure webhook integrations with major platforms like Zoho, HubSpot, Salesforce, and WooCommerce. All conversations, lead variables, and status updates are synced directly to your central customer profiles.'
  },
  {
    q: 'Is WhatsApp Cloud API secure?',
    a: "Absolutely. All messaging is backed by Meta's secure server infrastructure and GDPR-compliant end-to-end encryption protocols, assuring your customer data stays strictly protected."
  },
  {
    q: 'What are the pricing models?',
    a: "Meta operates on conversation-based pricing (24-hour windows). You pay per conversation: User-initiated (general support queries) or Business-initiated (broadcast templates/utility flows). The first 1,000 support chats each month are free."
  },
  {
    q: 'Can I automate responses using the Cloud API?',
    a: 'Yes, we design custom-tailored chatbot flows. Common questions are answered automatically, while complex queries route seamlessly to specific human agents based on user input.'
  },
  {
    q: 'How quickly can I go live with WhatsApp messaging?',
    a: 'We typically complete Meta developer setup, number porting, template approvals, and CRM integrations in 3 to 5 business days.'
  },
  {
    q: 'Do you provide analytics for WhatsApp campaigns?',
    a: 'Yes. We build a central tracking framework. You can see delivery rates, open rates, read rates, and CTRs directly in your dashboard, along with UTM tracking mapped directly to Google Analytics 4.'
  },
  {
    q: 'What are the business benefits of WhatsApp Cloud API?',
    a: 'It offers unbeatable 98% open rates, drives 3x higher conversion compared to email marketing, automates customer support, reduces cart abandonment rates, and gives you a direct-to-consumer communication line.'
  }
];

export default function WhatsAppPageClient() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [activeMenuOpt, setActiveMenuOpt] = useState<string>('Tele-Consultation');

  return (
    <div className="bg-[#F7F5F0] text-[#191919] overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
        <div className="absolute -top-40 right-0 w-[600px] h-[600px] bg-green-500/5 rounded-full blur-[140px] pointer-events-none" />
        
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Copy Column */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="mb-6">
                <Badge color="green">WhatsApp Cloud API Setup</Badge>
              </div>
              
              <h1 className="font-sans font-bold text-4xl sm:text-5xl md:text-6xl text-[#191919] mb-6 leading-[1.1] tracking-tight">
                Scale Your Growth with WhatsApp API
              </h1>
              
              <p className="text-[#565656] text-base sm:text-lg leading-relaxed mb-8 max-w-xl font-sans">
                Connect, convert, and support customers at scale. Automate support queries, recover carts, and drive conversions with Meta's official messaging platform.
              </p>
              
              {/* Bullet List */}
              <ul className="space-y-4 mb-10 w-full">
                {[
                  '98%+ open rates with instant message delivery',
                  'Send order updates & CRM sync automatically',
                  'Automate FAQs & route chats to live agents'
                ].map((text, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <GreenTickIcon />
                    <span className="text-sm sm:text-base text-[#191919] font-sans font-medium">{text}</span>
                  </li>
                ))}
              </ul>
              
              <div className="flex flex-wrap gap-4">
                <Link href="/book-strategy-call" className="btn-primary py-4 px-8 text-base">
                  Book a Demo <ArrowRight size={18} />
                </Link>
                <Link href="/contact" className="btn-secondary py-4 px-8 text-base">
                  Contact Sales
                </Link>
              </div>
            </div>
            
            {/* Live Interactive Phone Visual */}
            <div className="lg:col-span-5 flex justify-center relative">
              {/* Glow background */}
              <div className="absolute inset-0 bg-green-500/10 rounded-full blur-3xl -z-10 transform scale-90" />
              
              {/* Device container */}
              <div className="w-[250px] sm:w-[270px] bg-white border-[6px] border-[#191919] rounded-[36px] shadow-[0_20px_50px_rgba(0,0,0,0.06)] overflow-hidden flex flex-col relative aspect-[9/18.5]">
                {/* Speaker/Camera notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-[#191919] rounded-b-2xl z-40 flex items-center justify-center">
                  <div className="w-12 h-1 bg-white/20 rounded-full mb-1" />
                </div>

                {/* WhatsApp App Header */}
                <div className="bg-[#075E54] text-white pt-8 pb-3 px-4 flex items-center gap-2.5 shadow-md z-30">
                  <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center font-bold text-sm">WS</div>
                  <div className="flex flex-col text-left">
                    <span className="font-sans font-bold text-xs">Webspecia Health Bot</span>
                    <span className="text-[10px] text-green-300 flex items-center gap-1 font-sans">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                      Online
                    </span>
                  </div>
                </div>

                {/* WhatsApp Chat Area */}
                <div className="flex-1 bg-[#ECE5DD] p-3 overflow-y-auto space-y-3 flex flex-col justify-end">
                  
                  {/* Bot Intro Bubble */}
                  <div className="bg-white px-3 py-2 rounded-2xl rounded-tl-none shadow-sm max-w-[85%] text-left">
                    <p className="text-[11px] text-[#8A8A8A] font-sans font-semibold mb-0.5">Today 10:35 PM</p>
                    <p className="text-xs text-[#191919] font-sans leading-normal">
                      Welcome to SWASTHYA support! 👋 Please select an option from the menu below to start:
                    </p>
                  </div>

                  {/* Bot Interactive Options Menu Box */}
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="bg-white rounded-2xl shadow-sm border border-black/5 overflow-hidden w-full"
                  >
                    <div className="bg-slate-50 px-3.5 py-2 border-b border-black/5 flex items-center justify-between">
                      <span className="text-[11px] font-bold text-slate-500 tracking-wide font-sans">OPTIONS MENU</span>
                      <span className="text-[9px] bg-green-500/10 text-green-700 font-bold px-2 py-0.5 rounded-full">Interactive</span>
                    </div>

                    <div className="p-1 space-y-1 max-h-[180px] overflow-y-auto">
                      {[
                        'Consult our Senior Physician',
                        'Tele-Consultation Booking',
                        'In-Patient Admission Info',
                        'Out-Patient Therapy Info',
                        'Wellness Messages Alerts',
                        'Physiotherapy Help',
                        'Child Rehab Help'
                      ].map((opt) => (
                        <button
                          key={opt}
                          onClick={() => setActiveMenuOpt(opt)}
                          className={`w-full text-left px-3 py-2 rounded-xl text-[11px] font-medium font-sans flex items-center justify-between transition-all ${
                            activeMenuOpt === opt 
                              ? 'bg-[#128C7E] text-white' 
                              : 'hover:bg-slate-50 text-slate-700'
                          }`}
                        >
                          <span className="truncate">{opt}</span>
                          {activeMenuOpt === opt ? (
                            <CheckCircle2 size={12} className="text-white flex-shrink-0" />
                          ) : (
                            <div className="w-3 h-3 rounded-full border border-slate-300 flex-shrink-0" />
                          )}
                        </button>
                      ))}
                    </div>
                  </motion.div>

                  {/* Simulated user response bubble */}
                  <AnimatePresence mode="wait">
                    {activeMenuOpt && (
                      <motion.div
                        key={activeMenuOpt}
                        initial={{ opacity: 0, scale: 0.95, y: 8 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        className="bg-[#DCF8C6] px-3 py-2 rounded-2xl rounded-tr-none shadow-sm max-w-[85%] self-end text-left"
                      >
                        <p className="text-xs text-[#191919] font-sans font-medium">{activeMenuOpt}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>

                {/* WhatsApp Chat Footer bar */}
                <div className="bg-[#F0F0F0] p-2 border-t border-slate-200 flex items-center gap-2">
                  <div className="flex-1 bg-white rounded-full px-3.5 py-1.5 border border-slate-200 text-[10px] text-slate-400 text-left font-sans">
                    Tap to select an item...
                  </div>
                  <div className="w-7 h-7 rounded-full bg-[#128C7E] flex items-center justify-center text-white">
                    <ArrowRight size={12} />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. WHY WHATSAPP STATS */}
      <section className="section-padding relative overflow-hidden bg-[#F7F5F0]">
        <div className="absolute inset-x-0 top-0 h-px bg-black/5" />
        
        <div className="container-custom relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge color="violet">Why WhatsApp Is Every Brand's Secret Weapon</Badge>
            <h2 className="font-sans font-bold text-3xl sm:text-4xl text-[#191919] mt-4 mb-4 leading-tight">
              Your highest-performing growth channel
            </h2>
            <p className="text-[#565656] text-sm sm:text-base font-sans leading-relaxed">
              From unbeatable open rates to 3x more conversions, WhatsApp outperforms traditional marketing channels.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="bg-white rounded-2xl border border-black/5 p-6 hover:shadow-md transition-all duration-300 flex flex-col items-center justify-center text-center cursor-default group"
              >
                <div className="font-syne font-bold text-4xl sm:text-5xl text-[#191919] mb-2 group-hover:scale-105 transition-transform duration-200">
                  {stat.value}
                </div>
                <div className="font-sans font-semibold text-xs sm:text-sm text-[#191919] mb-1">
                  {stat.label}
                </div>
                <div className="text-[11px] text-slate-500 font-sans leading-relaxed">
                  {stat.desc}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center">
            <Link href="/book-strategy-call" className="btn-primary py-3.5 px-8 text-sm">
              Unlock WhatsApp Marketing for Your Business
            </Link>
          </div>
        </div>
      </section>

      {/* 3. CORE FEATURES & USE CASES */}
      <section className="section-padding relative overflow-hidden bg-[#F7F5F0]">
        <div className="container-custom relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge color="cyan">Engagement Infrastructure</Badge>
            <h2 className="font-sans font-bold text-3xl sm:text-4xl text-[#191919] mt-4 mb-4 leading-tight">
              WhatsApp Cloud API — Engage, Automate & Convert
            </h2>
            <p className="text-[#565656] text-sm sm:text-base font-sans">
              Build high-converting chat flows with verified messaging infrastructure powered by Meta.
            </p>
          </div>

          {/* Three Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {mainFeatures.map((feat, idx) => {
              const IconComp = feat.icon;
              return (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: idx * 0.1 }}
                  className="bg-white rounded-2xl border border-black/5 p-6 hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#F7F5F0] flex items-center justify-center text-[#191919] mb-5 group-hover:scale-110 transition-transform duration-300">
                    <IconComp size={22} />
                  </div>
                  <h3 className="font-syne font-bold text-lg text-[#191919] mb-2">{feat.title}</h3>
                  <p className="text-[#565656] text-sm leading-relaxed font-sans">{feat.desc}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Use cases checklist */}
          <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-black/5 p-8 sm:p-10 mb-12 shadow-sm">
            <h3 className="font-syne font-bold text-2xl text-[#191919] mb-8 text-center sm:text-left">
              Use Cases Our Clients Love
            </h3>
            
            <div className="space-y-6">
              {useCases.map((useCase, idx) => {
                const IconComp = useCase.icon;
                return (
                  <div key={useCase.title} className="flex gap-4 items-start pb-5 border-b border-black/5 last:border-0 last:pb-0">
                    <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center text-green-600 flex-shrink-0">
                      <IconComp size={16} />
                    </div>
                    <div className="flex-1 text-left">
                      <h4 className="font-sans font-bold text-sm sm:text-base text-[#191919] flex flex-wrap gap-x-2 gap-y-0.5 items-center">
                        <span>{useCase.title}:</span>
                        <span className="text-xs bg-slate-100 text-slate-500 font-medium px-2.5 py-0.5 rounded-full">
                          {useCase.highlight}
                        </span>
                      </h4>
                      <p className="text-xs sm:text-sm text-[#565656] font-sans mt-1 leading-relaxed">
                        {useCase.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sub banner */}
          <div className="text-center max-w-xl mx-auto">
            <h4 className="font-syne font-bold text-lg text-[#191919] mb-2">Fully Managed by Webspecia</h4>
            <p className="text-[#565656] text-xs sm:text-sm font-sans mb-6">
              We integrate it all — Zoho, Shopify, WooCommerce or custom setups — and handle template setup, green tick, and launch.
            </p>
            <Link href="/book-strategy-call" className="btn-primary py-3 px-8 text-sm">
              Book Your WhatsApp API Demo
            </Link>
          </div>

        </div>
      </section>

      {/* 4. ECOMMERCE ON WHATSAPP SIMPLIFIED */}
      <section className="section-padding relative overflow-hidden bg-[#F7F5F0]">
        <div className="absolute inset-x-0 top-0 h-px bg-black/5" />
        
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Phone Catalogue Column */}
            <div className="lg:col-span-5 flex justify-center order-2 lg:order-1 relative">
              <div className="absolute inset-0 bg-green-500/5 rounded-full blur-3xl -z-10 transform scale-90" />
              
              {/* Smartphone Catalogue */}
              <div className="w-[300px] bg-white border-[8px] border-[#191919] rounded-[40px] shadow-[0_25px_60px_rgba(0,0,0,0.06)] overflow-hidden flex flex-col relative aspect-[9/18.5]">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-5 bg-[#191919] rounded-b-xl z-40" />

                {/* Chat Header */}
                <div className="bg-[#075E54] text-white pt-6 pb-2.5 px-4 flex items-center gap-2 z-30">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-bold text-xs">YS</div>
                  <div className="flex flex-col text-left">
                    <span className="font-sans font-bold text-[10px]">Your Brand Store</span>
                    <span className="text-[8px] text-green-300">Online</span>
                  </div>
                </div>

                {/* Catalogue Chat body */}
                <div className="flex-1 bg-[#ECE5DD] p-3 overflow-y-auto space-y-3 flex flex-col justify-end">
                  
                  {/* Floating welcome bubble */}
                  <div className="bg-white px-3 py-2 rounded-2xl rounded-tl-none shadow-sm max-w-[85%] text-left">
                    <p className="text-xs text-[#191919] font-sans">
                      Hey there, check out our top product collections. Start Shopping 👇
                    </p>
                  </div>

                  {/* Catalogue Menu Card */}
                  <div className="bg-white rounded-2xl shadow-sm border border-black/5 overflow-hidden w-full">
                    <div className="bg-[#075E54] text-white px-3 py-2 flex items-center gap-1.5">
                      <ShoppingBag size={12} />
                      <span className="text-[10px] font-bold font-sans">STORE CATALOGUE</span>
                    </div>

                    {/* Catalogue Items */}
                    <div className="divide-y divide-black/5">
                      {[
                        { name: 'Footwear', price: 'Rs. 1,200', desc: 'Premium Running Shoes' },
                        { name: 'FMCG', price: 'Rs. 600', desc: 'Daily essentials pack' },
                        { name: 'Jewellery', price: 'Rs. 1,500', desc: 'Handcrafted Necklaces' },
                        { name: 'Phone cover', price: 'Rs. 300', desc: 'Glassmorphic hardcase' },
                        { name: 'Cosmetics', price: 'Rs. 500', desc: 'Organic skin glow set' }
                      ].map((item) => (
                        <div key={item.name} className="p-2.5 flex items-center justify-between text-left hover:bg-slate-50 transition-colors">
                          <div>
                            <p className="text-[11px] font-bold text-slate-800 font-sans">{item.name}</p>
                            <p className="text-[8px] text-slate-500 font-sans">{item.desc}</p>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[9px] bg-slate-100 font-bold px-1.5 py-0.5 rounded text-slate-600 font-sans">{item.price}</span>
                            <ChevronRight size={10} className="text-slate-400" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer buttons */}
                <div className="bg-white p-2 border-t border-slate-200 text-center text-[10px] font-bold text-slate-600 font-sans">
                  View Full Store Catalogue
                </div>
              </div>

              {/* Broadcast status bubble widget */}
              <div className="absolute -bottom-6 right-4 sm:-right-8 bg-white border border-black/5 shadow-lg rounded-2xl p-3 flex flex-col items-center w-[160px] text-center z-40">
                <div className="flex items-center -space-x-1.5 mb-2">
                  <div className="w-5 h-5 rounded-full bg-blue-500 border border-white flex items-center justify-center text-[8px] text-white font-bold">A</div>
                  <div className="w-5 h-5 rounded-full bg-green-500 border border-white flex items-center justify-center text-[8px] text-white font-bold">B</div>
                  <div className="w-5 h-5 rounded-full bg-purple-500 border border-white flex items-center justify-center text-[8px] text-white font-bold">C</div>
                  <div className="w-5 h-5 rounded-full bg-yellow-500 border border-white flex items-center justify-center text-[8px] text-white font-bold">D</div>
                </div>
                <p className="text-[9px] text-[#565656] font-sans leading-snug">
                  Sending message to <strong className="text-[#191919]">1,000s of opted-in</strong> customers.
                </p>
              </div>

            </div>

            {/* Copy Column */}
            <div className="lg:col-span-7 flex flex-col items-start order-1 lg:order-2 text-left">
              <Badge color="cyan">Simplified Shopping</Badge>
              <h2 className="font-sans font-bold text-3xl sm:text-4xl text-[#191919] mt-4 mb-6 leading-tight">
                eCommerce on WhatsApp Simplified.
              </h2>
              
              <ul className="space-y-4 mb-8">
                {[
                  { title: 'Setup store on WhatsApp', desc: 'Deploy automated storefront listings and order collections directly inside chat.' },
                  { title: 'Show catalog, accept orders, get paid', desc: 'Streamline full e-commerce checkouts and safe payments on WhatsApp interface.' },
                  { title: 'Transactional Notifications', desc: 'Deliver rapid shipping notices, receipt delivery, and abandoned cart follow-ups.' }
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-3.5 items-start">
                    <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center text-green-600 mt-1 flex-shrink-0">
                      <CheckCircle2 size={12} />
                    </div>
                    <div>
                      <h4 className="font-sans font-bold text-sm sm:text-base text-[#191919]">{item.title}</h4>
                      <p className="text-xs sm:text-sm text-[#565656] font-sans mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
              
              <p className="text-[#565656] text-sm sm:text-base font-sans mb-8">
                Manage marketing, Sales & Customer support from one place.
              </p>
              
              <Link href="/book-strategy-call" className="btn-primary py-3.5 px-8 text-sm">
                Watch it in action
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* 5. FAQS ACCORDION GRID */}
      <section className="section-padding relative overflow-hidden bg-[#F7F5F0]">
        <div className="absolute inset-x-0 top-0 h-px bg-black/5" />
        
        <div className="container-custom relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge color="violet">FAQ</Badge>
            <h2 className="font-sans font-bold text-3xl sm:text-4xl text-[#191919] mt-4 mb-3">
              WhatsApp Cloud API FAQs — All You Need to Know
            </h2>
            <p className="text-[#565656] text-sm sm:text-base font-sans">
              Frequently asked questions about integration, Meta setup, templates, and pricing.
            </p>
          </div>

          {/* 2-Column Accordion Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto text-left">
            {[0, 1].map((colIdx) => (
              <div key={colIdx} className="space-y-4">
                {faqs
                  .slice(colIdx * 5, (colIdx + 1) * 5)
                  .map((faq, idx) => {
                    const globalIdx = colIdx * 5 + idx;
                    const isOpen = activeFaq === globalIdx;
                    return (
                      <div
                        key={globalIdx}
                        className="bg-white rounded-2xl border border-black/5 overflow-hidden transition-all duration-300"
                      >
                        <button
                          onClick={() => setActiveFaq(isOpen ? null : globalIdx)}
                          className="w-full px-6 py-5 flex items-center justify-between text-left gap-4 font-sans font-bold text-sm sm:text-base text-[#191919] hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <span className="leading-snug">{faq.q}</span>
                          <motion.div
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.25 }}
                            className="flex-shrink-0 text-slate-400"
                          >
                            <ChevronDown size={18} />
                          </motion.div>
                        </button>
                        
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: 'easeInOut' }}
                            >
                              <div className="px-6 pb-5 text-xs sm:text-sm text-[#565656] font-sans leading-relaxed border-t border-black/5 pt-4 bg-slate-50/50">
                                {faq.a}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
              </div>
            ))}
          </div>

        </div>
      </section>

      <CTABanner />
    </div>
  );
}
