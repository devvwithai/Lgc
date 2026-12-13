'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { InnotecLogo } from './BrandMarks';

interface NavbarProps {
  onOpenModal: (topic?: string) => void;
}

const navDropdowns: Record<
  string,
  { label: string; href: string; desc: string }[]
> = {
  'About Us': [
    {
      label: 'Our Advantages',
      href: '#advantages',
      desc: 'Why enterprise teams choose Innotec',
    },
    {
      label: 'Our Clients',
      href: '#clients',
      desc: 'Global brands we partner with',
    },
    {
      label: 'Why Collaborate',
      href: '#collaborate',
      desc: 'Our delivery methodology & values',
    },
  ],
  'What We Do': [
    {
      label: 'Custom Software Development',
      href: '#services',
      desc: 'Tailored architectures built to scale',
    },
    {
      label: 'Cloud Computing Solutions',
      href: '#services',
      desc: 'Resilient cloud infrastructure & DevOps',
    },
    {
      label: 'Cyber Security Service',
      href: '#services',
      desc: 'Zero-trust protection & compliance',
    },
    {
      label: 'AI & Machine Learning',
      href: '#services',
      desc: 'Applied intelligence & automation',
    },
  ],
  Insights: [
    {
      label: 'Portfolio Showcase',
      href: '#portfolio',
      desc: 'Curated engineering case highlights',
    },
    {
      label: 'Client Testimonials',
      href: '#testimonials',
      desc: 'Verified outcomes from our partners',
    },
    {
      label: 'Frequently Asked Questions',
      href: '#faq',
      desc: 'Answers on timelines, stack & support',
    },
  ],
  Contact: [
    {
      label: 'Schedule Discovery Call',
      href: '#contact-action',
      desc: 'Speak directly with a solution architect',
    },
    {
      label: 'Support & Policies',
      href: '#footer',
      desc: 'Help center and legal documentation',
    },
  ],
};

export default function Navbar({ onOpenModal }: NavbarProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleLinkAction = (href: string, label: string) => {
    setOpenMenu(null);
    setMobileOpen(false);
    if (href === '#contact-action') {
      onOpenModal(label);
    }
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 w-full max-w-full bg-[#121214]/90 backdrop-blur-xl border-b border-white/[0.06]"
    >
      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8 h-16 md:h-20 flex items-center justify-between gap-2 sm:gap-4 md:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#"
          className="whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9553FF] rounded-lg"
          aria-label="Innotec Home"
        >
          <InnotecLogo />
        </a>

        {/* Zone 2: Primary Desktop Navigation Links */}
        <nav
          className="hidden lg:flex items-center gap-7 text-[13px] font-medium text-white/75"
          aria-label="Main navigation"
        >
          {(['About Us', 'What We Do'] as const).map((item) => (
            <div key={item} className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === item ? null : item)}
                className="inline-flex items-center gap-1.5 py-2 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:text-white"
                aria-expanded={openMenu === item}
              >
                <span>{item}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === item
                      ? 'rotate-180 text-[#9553FF]'
                      : 'text-white/55'
                  }`}
                />
              </button>
              <AnimatePresence>
                {openMenu === item && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-0 top-full mt-2 w-72 rounded-2xl bg-[#1A1A1E] border border-white/10 p-2 shadow-2xl"
                  >
                    {navDropdowns[item].map((sub) => (
                      <a
                        key={sub.label}
                        href={sub.href}
                        onClick={() => handleLinkAction(sub.href, sub.label)}
                        className="block rounded-xl px-3.5 py-2.5 hover:bg-white/[0.06] transition-colors"
                      >
                        <div className="text-[13px] font-semibold text-white">
                          {sub.label}
                        </div>
                        <div className="text-[11px] text-white/55 mt-0.5">
                          {sub.desc}
                        </div>
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}

          <a
            href="#latest-work"
            className="py-2 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Our Results
          </a>

          {(['Insights', 'Contact'] as const).map((item) => (
            <div key={item} className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === item ? null : item)}
                className="inline-flex items-center gap-1.5 py-2 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:text-white"
                aria-expanded={openMenu === item}
              >
                <span>{item}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === item
                      ? 'rotate-180 text-[#9553FF]'
                      : 'text-white/55'
                  }`}
                />
              </button>
              <AnimatePresence>
                {openMenu === item && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute right-0 top-full mt-2 w-68 rounded-2xl bg-[#1A1A1E] border border-white/10 p-2 shadow-2xl"
                  >
                    {navDropdowns[item].map((sub) => (
                      <a
                        key={sub.label}
                        href={
                          sub.href === '#contact-action' ? '#contact' : sub.href
                        }
                        onClick={(e) => {
                          if (sub.href === '#contact-action') {
                            e.preventDefault();
                          }
                          handleLinkAction(sub.href, sub.label);
                        }}
                        className="block rounded-xl px-3.5 py-2.5 hover:bg-white/[0.06] transition-colors"
                      >
                        <div className="text-[13px] font-semibold text-white">
                          {sub.label}
                        </div>
                        <div className="text-[11px] text-white/55 mt-0.5">
                          {sub.desc}
                        </div>
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenModal('Free Consultation')}
            className="inline-flex items-center justify-center rounded-full bg-[#F3DEC8] hover:bg-[#FAF0E4] text-[#141414] font-semibold text-xs sm:text-[13px] px-3.5 sm:px-6 py-2 sm:py-2.5 transition-all duration-300 ease-in-out hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9553FF]"
          >
            Try it Free
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/[0.07] border border-white/10 text-white hover:bg-white/[0.14] transition-all duration-300 ease-in-out cursor-pointer shrink-0"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            ) : (
              <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Full-Width Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden bg-[#16161A]/98 backdrop-blur-xl border-b border-white/10"
          >
            <div className="px-5 py-5 flex flex-col gap-1">
              {[
                { label: 'About Us', href: '#advantages' },
                { label: 'What We Do', href: '#services' },
                { label: 'Our Results', href: '#latest-work' },
                { label: 'Portfolio', href: '#portfolio' },
                { label: 'Testimonials', href: '#testimonials' },
                { label: 'FAQ', href: '#faq' },
                { label: 'Contact', href: '#footer' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-3 px-3 rounded-xl text-[15px] font-medium text-white/85 hover:text-white hover:bg-white/[0.05] transition-all duration-300 ease-in-out"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-white/35" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
