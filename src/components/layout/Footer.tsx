'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin } from 'lucide-react';
import Logo from '../ui/Logo';

// Custom SVG Icons to support old lucide-react versions natively without bundle issues
function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
      <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 16 16" className="w-4 h-4" fill="currentColor">
      <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/>
    </svg>
  );
}

type FooterLink = { label: string; to: string; isComingSoon?: boolean };

const footerSections: Record<string, FooterLink[]> = {
  Company: [
    { label: 'About Us',       to: '/about'       },
    { label: 'Career',         to: '/join'        },
    { label: 'Case Studies',   to: '/case-studies'},
    { label: 'Official Blog',  to: '/'            },
  ],
  Services: [
    { label: 'Performance Marketing', to: '/'                     },
    { label: 'CRM Automation',        to: '/'                     },
    { label: 'Server-Side Tracking',  to: '/server-side-tracking' },
    { label: 'Analytics Setup',       to: '/'                     },
  ],
  Products: [
    { label: 'Xbot',                   to: 'https://xbot.webspecia.in/', isComingSoon: false },
    { label: 'Xpress',                 to: '#', isComingSoon: true  },
    { label: 'Xforms',                 to: '/xforms-leads'          },
    { label: 'FPD Detector',           to: '#', isComingSoon: true  },
  ],
};

const socials = [
  { icon: FacebookIcon, href: 'https://www.facebook.com/webspecia.in/', label: 'Facebook', hoverBg: '#1877F2' },
  { icon: YoutubeIcon,  href: 'https://www.youtube.com/webspecia', label: 'YouTube', hoverBg: '#FF0000' },
  { icon: InstagramIcon,href: 'https://www.instagram.com/web_specia', label: 'Instagram', hoverBg: '#E1306C' },
  { icon: LinkedinIcon, href: 'https://www.linkedin.com/company/webspecia/posts/?feedView=all', label: 'LinkedIn', hoverBg: '#0077B5' },
  { icon: WhatsAppIcon, href: 'https://api.whatsapp.com/send/?phone=916206372640&text&type=phone_number&app_absent=0', label: 'WhatsApp', hoverBg: '#25D366' },
];

export default function Footer() {
  return (
    <footer className="relative mt-16 md:mt-24 bg-black border-t border-white/10 overflow-hidden text-slate-300 pt-12 lg:pt-16 pb-12">
      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-x-12 lg:gap-y-10">
          
          {/* Brand Column */}
          <div className="flex flex-col items-start col-span-1 md:col-span-1 lg:col-span-3">
            <Link href="/" className="flex items-center mb-4">
              <Logo lightText={true} />
            </Link>
            
            <p className="text-slate-400 text-sm leading-relaxed mb-6 font-sans">
              Building Data-Driven Brands Since 2011.
            </p>

            {/* Social Icons with circular background */}
            <div className="flex items-center gap-2.5">
              {socials.map(({ icon: Icon, href, label, hoverBg }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, backgroundColor: hoverBg }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white cursor-pointer"
                >
                  <Icon />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Columns (Company, Services, Products) */}
          {Object.entries(footerSections).map(([sectionTitle, links]) => (
            <div key={sectionTitle} className="flex flex-col col-span-1 md:col-span-1 lg:col-span-2">
              <h4 className="font-semibold text-white text-sm mb-5 tracking-wide font-sans">{sectionTitle}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.to}
                      className="text-sm text-slate-400 hover:text-white transition-colors duration-200 inline-flex items-center font-sans"
                    >
                      {link.label}
                      {link.isComingSoon && (
                        <span className="text-[10px] text-slate-500 ml-1.5 font-medium whitespace-nowrap">
                          (Coming Soon)
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Us Column */}
          <div className="flex flex-col col-span-1 md:col-span-2 lg:col-span-3">
            <h4 className="font-semibold text-white text-sm mb-5 tracking-wide font-sans">Contact Us</h4>
            <ul className="space-y-2 text-sm text-slate-400 font-sans">
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-brand-violet flex-shrink-0" />
                <a href="tel:+916206372640" className="hover:text-white transition-colors duration-200">
                  +91 62063 72640
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-brand-violet flex-shrink-0" />
                <a href="mailto:info@webspecia.in" className="hover:text-white transition-colors duration-200">
                  info@webspecia.in
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-brand-violet mt-1 flex-shrink-0" />
                <span className="leading-relaxed">
                  414, Fourth Floor<br />
                  Angel Mega Mall Kaushambi<br />
                  Ghaziabad, Uttar Pradesh 201012
                </span>
              </li>
            </ul>

            {/* App download badges */}
            <div className="flex flex-row gap-5 mt-6 flex-wrap">
              {/* App Store Badge */}
              <a
                href="https://apps.apple.com/au/app/chatbot-live-chat/id1627218767"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:opacity-80 transition-all duration-300 w-fit hover:-translate-y-0.5"
              >
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white flex-shrink-0">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.18.66-2.9 1.5-.63.72-1.18 1.87-1.03 2.97 1.11.09 2.23-.59 2.94-1.41z"/>
                </svg>
                <div className="text-left leading-none">
                  <span className="block text-[8px] text-slate-400 font-sans">Download on the</span>
                  <span className="block text-xs font-semibold text-white font-sans mt-0.5">App Store</span>
                </div>
              </a>

              {/* Google Play Badge */}
              <a
                href="https://play.google.com/store/apps/details?id=com.dfktv2.chatbot&pli=1"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:opacity-80 transition-all duration-300 w-fit hover:-translate-y-0.5"
              >
                <svg viewBox="0 0 24 24" className="w-6 h-6 flex-shrink-0">
                  <path d="M3.25 2.25c-.17.18-.25.46-.25.82v17.86c0 .36.08.64.25.82l.09.08L13.3 11.96v-.12L3.34 2.17l-.09.08z" fill="#4285F4" />
                  <path d="M16.64 8.62L13.3 11.84v.12l3.34 3.22.09-.05 3.96-2.25c1.13-.64 1.13-1.7 0-2.35l-3.96-2.25-.09-.06z" fill="#FBBC05" />
                  <path d="M13.3 11.84L3.34 21.8c.37.39.98.44 1.67.05l11.63-6.61-3.3-3.4z" fill="#EA4335" />
                  <path d="M13.3 11.84l3.34-3.22L5.01 2.01c-.69-.39-1.3-.34-1.67.05l9.96 9.78z" fill="#34A853" />
                </svg>
                <div className="text-left leading-none">
                  <span className="block text-[8px] text-slate-400 font-sans">GET IT ON</span>
                  <span className="block text-xs font-semibold text-white font-sans mt-0.5">Google Play</span>
                </div>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs font-sans">
            © {new Date().getFullYear()} Webspecia. All rights reserved. Built with ❤️ for AI-first growth.
          </p>
          <div className="flex items-center gap-2 text-xs text-slate-400 font-sans">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}
