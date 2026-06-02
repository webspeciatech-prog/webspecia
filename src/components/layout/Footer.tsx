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
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
      <path d="M17.472 14.382c-.022-.08-.124-.132-.26-.185-.136-.053-.807-.397-.93-.44-.123-.045-.212-.068-.302.068-.09.137-.348.437-.427.52-.079.083-.158.093-.294.04-.135-.053-.574-.21-1.095-.67-.406-.363-.68-.81-.76-.94-.079-.137-.009-.21.06-.278.062-.062.136-.158.204-.237.068-.08.09-.137.136-.227.045-.09.022-.169-.011-.237-.034-.069-.302-.724-.413-.99-.11-.264-.22-.228-.302-.228-.08-.003-.171-.003-.263-.003-.092 0-.243.034-.37.172-.128.138-.487.473-.487 1.154 0 .68.497 1.337.567 1.43.07.092.977 1.492 2.37 2.09.33.14.588.223.79.287.332.105.634.09.873.055.267-.04 1.23-.503 1.4-.99.17-.487.17-.905.12-1.025zM12 2A10 10 0 0 0 2 12c0 1.7.4 3.3 1.2 4.7L2 22l5.4-1.4c1.4.8 3 1.2 4.6 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2z"/>
    </svg>
  );
}

type FooterLink = { label: string; to: string; isComingSoon?: boolean };

const footerSections: Record<string, FooterLink[]> = {
  Company: [
    { label: 'About Us',       to: '/about'       },
    { label: 'Career',         to: '/career'      },
    { label: 'Case Studies',   to: '/case-studies'},
    { label: 'Official Blog',  to: '/blog'        },
  ],
  Services: [
    { label: 'Performance Marketing', to: '/#services'            },
    { label: 'CRM Automation',        to: '/whatsapp-api'          },
    { label: 'Server-Side Tracking',  to: '/server-side-tracking'  },
    { label: 'Analytics Setup',       to: '/#services'            },
  ],
  Products: [
    { label: 'Xbot',                   to: '#', isComingSoon: false },
    { label: 'Xpress',                 to: '#', isComingSoon: true  },
    { label: 'Xforms',                 to: '/xforms-leads'          },
    { label: 'FPD Detector',           to: '#', isComingSoon: true  },
  ],
};

const socials = [
  { icon: FacebookIcon, href: 'https://www.facebook.com/webspecia.in/', label: 'Facebook' },
  { icon: YoutubeIcon,  href: 'https://www.youtube.com/webspecia', label: 'YouTube'  },
  { icon: InstagramIcon,href: 'https://www.instagram.com/web_specia', label: 'Instagram'},
  { icon: LinkedinIcon, href: 'https://www.linkedin.com/company/webspecia/posts/?feedView=all', label: 'LinkedIn' },
  { icon: WhatsAppIcon, href: 'https://api.whatsapp.com/send/?phone=916206372640&text&type=phone_number&app_absent=0', label: 'WhatsApp' },
];

export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/10 overflow-hidden text-slate-300">
      <div className="container-custom py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          
          {/* Brand Column (Span 1) */}
          <div className="flex flex-col items-start">
            <Link href="/" className="flex items-center mb-4">
              <Logo lightText={true} />
            </Link>
            
            <p className="text-slate-400 text-sm leading-relaxed mb-6 font-sans">
              Building Data-Driven Brands Since 2011.
            </p>

            {/* Social Icons with circular background */}
            <div className="flex items-center gap-2.5">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.2)' }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white transition-colors duration-200 cursor-pointer"
                >
                  <Icon />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Columns (Company, Services, Products) */}
          {Object.entries(footerSections).map(([sectionTitle, links]) => (
            <div key={sectionTitle} className="flex flex-col">
              <h4 className="font-semibold text-white text-sm mb-5 tracking-wide font-sans">{sectionTitle}</h4>
              <ul className="space-y-3">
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

          {/* Contact Us Column (Span 1) */}
          <div className="flex flex-col">
            <h4 className="font-semibold text-white text-sm mb-5 tracking-wide font-sans">Contact Us</h4>
            <ul className="space-y-4 text-sm text-slate-400 font-sans">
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
            <div className="flex flex-col sm:flex-row gap-2 mt-6">
              {/* App Store Badge */}
              <a
                href="https://apps.apple.com/au/app/chatbot-live-chat/id1627218767"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#111] border border-white/10 px-3 py-1.5 rounded-lg hover:bg-white/10 hover:border-white/20 transition-all duration-200 w-fit"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.18.66-2.9 1.5-.63.72-1.18 1.87-1.03 2.97 1.11.09 2.23-.59 2.94-1.41z"/>
                </svg>
                <div className="text-left leading-none">
                  <p className="text-[8px] text-slate-400">Download on the</p>
                  <p className="text-[11px] font-semibold text-white font-sans mt-0.5">App Store</p>
                </div>
              </a>

              {/* Google Play Badge */}
              <a
                href="https://play.google.com/store/apps/details?id=com.dfktv2.chatbot&pli=1"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#111] border border-white/10 px-3 py-1.5 rounded-lg hover:bg-white/10 hover:border-white/20 transition-all duration-200 w-fit"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                  <path d="M3 5.277c0-.987 1.076-1.594 1.923-1.085l14.73 8.84c.81.487.81 1.66 0 2.148L4.923 24.02C4.076 24.529 3 23.922 3 22.936V5.277z" />
                </svg>
                <div className="text-left leading-none">
                  <p className="text-[8px] text-slate-400">GET IT ON</p>
                  <p className="text-[11px] font-semibold text-white font-sans mt-0.5">Google Play</p>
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
