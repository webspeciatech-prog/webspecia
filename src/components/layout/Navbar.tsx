'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import { navLinks } from '../../data';
import Logo from '../ui/Logo';

/* ─── Dropdown animation ─────────────────────────────────────── */
const dropdownVariants: Variants = {
  hidden:  { opacity: 0, y: -4, scale: 0.98 },
  visible: { opacity: 1, y: 0,  scale: 1, transition: { duration: 0.15, ease: 'easeOut' } },
  exit:    { opacity: 0, y: -4, scale: 0.98, transition: { duration: 0.1 } },
};

const drawerVariants: Variants = {
  hidden:  { x: '100%', opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 30 } },
  exit:    { x: '100%', opacity: 0, transition: { duration: 0.2, ease: 'easeIn' } },
};

export default function Navbar() {
  const [scrolled, setScrolled]             = useState(false);
  const [mobileOpen, setMobileOpen]         = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname   = usePathname();

  /* Close drawer on route change */
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  /* Scroll detection */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Body lock when drawer open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const openDropdown  = (label: string) => { if (timeoutRef.current) clearTimeout(timeoutRef.current); setActiveDropdown(label); };
  const closeDropdown = ()              => { timeoutRef.current = setTimeout(() => setActiveDropdown(null), 120); };

  const isActive = (item: (typeof navLinks)[0]) =>
    (item.href && pathname === item.href) ||
    (item.dropdown?.some(s => pathname === s.href) ?? false);

  return (
    <>
      {/* ── Navbar ────────────────────────────────────────────── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-350 bg-black border-b border-white/10 shadow-lg`}
      >
        <div className="container-custom flex items-center justify-between h-[68px] md:h-20">

          {/* Logo */}
          <Link href="/" className="flex items-center flex-shrink-0">
            <Logo lightText={true} />
          </Link>

          {/* ── Desktop nav ─────────────────────────────────── */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((item) =>
              item.dropdown ? (
                /* Dropdown trigger */
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => openDropdown(item.label)}
                  onMouseLeave={closeDropdown}
                >
                  <button
                    className={`group flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
                      isActive(item)
                        ? 'text-white font-semibold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      size={13}
                      className={`transition-transform duration-200 opacity-60 ${
                        activeDropdown === item.label ? 'rotate-180 opacity-100' : ''
                      }`}
                    />
                  </button>

                  {/* Active indicator underline */}
                  {isActive(item) && (
                    <span className="absolute bottom-[-4px] left-3 right-3 h-[2px] bg-white rounded-full" />
                  )}

                  {/* Dropdown panel */}
                  <AnimatePresence>
                    {activeDropdown === item.label && (
                      <motion.div
                        variants={dropdownVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        onMouseEnter={() => openDropdown(item.label)}
                        onMouseLeave={closeDropdown}
                        className="absolute top-full left-0 mt-2 w-60 rounded-xl overflow-hidden shadow-lg border border-white/10 bg-black"
                      >
                        <div className="py-1">
                          {item.dropdown!.map((sub) => {
                            const subActive = pathname === sub.href;
                            return (
                              <Link
                                key={sub.label}
                                href={sub.href}
                                className={`flex items-center gap-3 px-4 py-2.5 mx-1 rounded-lg text-sm transition-all duration-150 group ${
                                  subActive
                                    ? 'bg-white/10 text-white font-medium'
                                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                                }`}
                              >
                                <span>{sub.label}</span>
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                /* Plain link */
                <Link
                  key={item.label}
                  href={item.href || '#'}
                  className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    pathname === item.href
                      ? 'text-white font-semibold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                  {pathname === item.href && (
                    <span className="absolute bottom-[-4px] left-3 right-3 h-[2px] bg-white rounded-full" />
                  )}
                </Link>
              )
            )}
          </nav>

          {/* ── Desktop CTAs ─────────────────────────────────── */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Cognidom AI pill */}
            <motion.a
              href="https://cognidom.ai"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-white border border-white/20 hover:border-white/55 hover:bg-white/5 transition-all duration-200 font-sans"
            >
              Cognidom AI
            </motion.a>

            {/* Primary CTA */}
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/book-strategy-call"
                className="flex items-center gap-1 px-5 py-2.5 rounded-full text-sm font-medium text-black bg-white hover:bg-slate-100 transition-all duration-200 font-sans shadow-sm"
              >
                Book a Call
              </Link>
            </motion.div>
          </div>

          {/* ── Mobile hamburger ─────────────────────────────── */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg text-white hover:bg-white/5 transition-all cursor-pointer"
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.div key="x" initial={{ rotate: -45, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 45, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <X size={20} />
                </motion.div>
              ) : (
                <motion.div key="menu" initial={{ rotate: 45, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -45, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <Menu size={20} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </header>

      {/* ── Mobile Drawer ─────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-60 bg-black/60 backdrop-blur-sm lg:hidden"
            />

            {/* Drawer panel */}
            <motion.div
              variants={drawerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-0 right-0 bottom-0 z-70 w-[300px] lg:hidden overflow-y-auto bg-black border-l border-white/10"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                <Link href="/" onClick={() => setMobileOpen(false)}>
                  <Logo showSubtitle={false} lightText={true} />
                </Link>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-lg text-white hover:bg-white/5 transition-all cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Nav links */}
              <nav className="px-4 py-5 space-y-1">
                {navLinks.map((item, itemIdx) => (
                  <div key={item.label}>
                    {item.dropdown ? (
                      <div className="mb-2">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-1 mt-3 font-sans">
                          {item.label}
                        </p>
                        {item.dropdown.map((sub) => {
                          const subActive = pathname === sub.href;
                          return (
                            <Link
                              key={sub.label}
                              href={sub.href}
                              onClick={() => setMobileOpen(false)}
                              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-150 font-sans ${
                                subActive
                                  ? 'text-white bg-white/10 font-semibold'
                                  : 'text-slate-300 hover:text-white hover:bg-white/5'
                              }`}
                            >
                              <span>{sub.label}</span>
                            </Link>
                          );
                        })}
                      </div>
                    ) : (
                      <Link
                        href={item.href || '#'}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center px-3 py-2.5 rounded-lg text-sm transition-all duration-150 font-sans ${
                          pathname === item.href
                            ? 'text-white bg-white/10 font-semibold'
                            : 'text-slate-300 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {item.label}
                      </Link>
                    )}

                    {itemIdx < navLinks.length - 1 && item.dropdown && (
                      <div className="h-px bg-white/10 my-1" />
                    )}
                  </div>
                ))}
              </nav>

              {/* Drawer footer CTAs */}
              <div className="px-4 pb-6 mt-2 space-y-2 border-t border-white/10 pt-4">
                <a
                  href="https://cognidom.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 w-full py-2.5 text-xs font-medium text-white border border-white/20 rounded-full hover:bg-white/5 transition-all font-sans"
                >
                  Cognidom AI
                </a>
                <Link
                  href="/book-strategy-call"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-1 w-full py-3 text-sm font-medium text-black bg-white rounded-full hover:bg-slate-100 transition-all font-sans shadow-sm"
                >
                  Book Strategy Call
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
