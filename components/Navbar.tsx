'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Menu, X, ArrowUpRight, User } from 'lucide-react';
import { InnotecLogo } from './BrandMarks';

interface NavbarProps {
  onOpenModal: (topic?: string) => void;
}

type DropdownKey = 'Services' | 'About Us' | 'Resources' | 'Contact';

const navDropdowns: Record<
  DropdownKey,
  { label: string; href: string; desc: string }[]
> = {
  Services: [
    {
      label: 'VPS & VDS Hosting',
      href: '#services',
      desc: 'Fast NVMe virtual servers with full root control',
    },
    {
      label: 'Dedicated & AI Servers',
      href: '#services',
      desc: 'Raw bare-metal boxes and GPU power all to yourself',
    },
    {
      label: 'Game Servers',
      href: '#services',
      desc: 'Lag-free Minecraft, FiveM, Rust & modded worlds',
    },
    {
      label: 'Bot, Web & Domains',
      href: '#services',
      desc: '24/7 Discord bots, Lavalink, websites & domains',
    },
  ],
  'About Us': [
    {
      label: 'Why People Love Us',
      href: '#advantages',
      desc: 'Real human support and instant upgrades',
    },
    {
      label: 'Our Community',
      href: '#clients',
      desc: 'Gamers, indie devs, and growing teams',
    },
    {
      label: 'Why Legacy Cloud',
      href: '#collaborate',
      desc: '99.99% uptime, DDoS shield & friendly help',
    },
  ],
  Resources: [
    {
      label: 'Under the Hood',
      href: '#portfolio',
      desc: 'Fast global locations and an easy-to-use panel',
    },
    {
      label: 'Community Reviews',
      href: '#testimonials',
      desc: 'Hear from real players, bot devs & makers',
    },
    {
      label: 'FAQ',
      href: '#faq',
      desc: 'Quick answers on uptime, DDoS, setup & domains',
    },
  ],
  Contact: [
    {
      label: 'Chat With Us',
      href: '#contact-action',
      desc: 'Need custom specs? Tell us what you are building',
    },
    {
      label: 'Help & Policies',
      href: '#footer',
      desc: 'Help center, status, and simple terms',
    },
  ],
};

const navItems: (
  | { type: 'dropdown'; label: DropdownKey; align: 'left' | 'right' }
  | { type: 'link'; label: string; href: string }
)[] = [
  { type: 'dropdown', label: 'Services', align: 'left' },
  { type: 'link', label: 'Our Network', href: '#latest-work' },
  { type: 'dropdown', label: 'About Us', align: 'left' },
  { type: 'dropdown', label: 'Resources', align: 'right' },
  { type: 'dropdown', label: 'Contact', align: 'right' },
];

export default function Navbar({ onOpenModal }: NavbarProps) {
  const [openMenu, setOpenMenu] = useState<DropdownKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleOpenMenu = (key: DropdownKey) => {
    cancelCloseTimer();
    setOpenMenu(key);
  };

  const handleCloseImmediately = () => {
    cancelCloseTimer();
    setOpenMenu(null);
  };

  const handleScheduleClose = () => {
    cancelCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpenMenu(null);
    }, 120);
  };

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        cancelCloseTimer();
        setOpenMenu(null);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        cancelCloseTimer();
        setOpenMenu(null);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelCloseTimer();
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLinkAction = (href: string, label: string) => {
    handleCloseImmediately();
    setMobileOpen(false);
    if (href === '#contact-action') {
      onOpenModal(label);
    }
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 w-full max-w-full bg-[#121214] border-b border-white/[0.07] transform-gpu"
    >
      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8 h-16 md:h-20 flex items-center justify-between gap-2 sm:gap-4 md:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#"
          className="whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9553FF]/60 rounded-lg"
          aria-label="Legacy Cloud Home"
        >
          <InnotecLogo />
        </a>

        {/* Zone 2: Primary Desktop Navigation Links (Services -> Our Network -> About Us -> Resources -> Contact) */}
        <nav
          className="hidden lg:flex items-center gap-7 text-[13px] font-medium text-white/75"
          aria-label="Main navigation"
        >
          {navItems.map((entry) => {
            if (entry.type === 'link') {
              return (
                <a
                  key={entry.label}
                  href={entry.href}
                  onMouseEnter={handleCloseImmediately}
                  className="group relative inline-flex items-center py-2 text-white/75 hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:text-white"
                >
                  <span>{entry.label}</span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 right-0 bottom-0.5 h-[1.5px] rounded-full bg-[#9553FF]/70 shadow-[0_0_5px_rgba(149,83,255,0.2)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-250 ease-out"
                  />
                </a>
              );
            }

            const isOpen = openMenu === entry.label;
            return (
              <div
                key={entry.label}
                className="relative"
                onMouseEnter={() => handleOpenMenu(entry.label)}
                onMouseLeave={handleScheduleClose}
              >
                <button
                  type="button"
                  onClick={() =>
                    isOpen
                      ? handleCloseImmediately()
                      : handleOpenMenu(entry.label)
                  }
                  onFocus={() => handleOpenMenu(entry.label)}
                  className={`group relative inline-flex items-center gap-1.5 py-2 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:text-white ${
                    isOpen ? 'text-white' : 'text-white/75 hover:text-white'
                  }`}
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                >
                  <span>{entry.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isOpen
                        ? 'rotate-180 text-[#9553FF]/85'
                        : 'text-white/50 group-hover:text-white/80'
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-0 right-0 bottom-0.5 h-[1.5px] rounded-full bg-[#9553FF]/70 shadow-[0_0_5px_rgba(149,83,255,0.2)] origin-left transition-transform duration-250 ease-out ${
                      isOpen
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 5, scale: 0.985 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 3, scale: 0.99 }}
                      transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                      onMouseEnter={() => handleOpenMenu(entry.label)}
                      onMouseLeave={handleScheduleClose}
                      className={`absolute top-full pt-2.5 z-50 ${
                        entry.align === 'right' ? 'right-0' : 'left-0'
                      }`}
                    >
                      <div className="w-72 rounded-2xl bg-[#1A1A1E] border border-white/[0.09] p-2 shadow-[0_14px_34px_rgba(0,0,0,0.42)]">
                        {navDropdowns[entry.label].map((sub) => (
                          <a
                            key={sub.label}
                            href={
                              sub.href === '#contact-action'
                                ? '#contact'
                                : sub.href
                            }
                            onClick={(e) => {
                              if (sub.href === '#contact-action') {
                                e.preventDefault();
                              }
                              handleLinkAction(sub.href, sub.label);
                            }}
                            className="block rounded-xl px-3.5 py-2.5 hover:bg-white/[0.055] transition-colors duration-150"
                          >
                            <div className="text-[13px] font-semibold text-white/95">
                              {sub.label}
                            </div>
                            <div className="text-[11px] text-white/50 mt-0.5">
                              {sub.desc}
                            </div>
                          </a>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Client Area CTA + Mobile Drawer Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenModal('Client Area Access')}
            className="group inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-[#F3DEC8] hover:bg-[#FAF0E4] text-[#141414] font-semibold text-xs sm:text-[13px] px-3.5 sm:px-5 py-2 sm:py-2.5 transition-[transform,background-color,box-shadow] duration-200 ease-out hover:-translate-y-[1px] hover:shadow-[0_4px_14px_rgba(149,83,255,0.14)] active:translate-y-0 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9553FF]/60"
          >
            <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 group-hover:scale-105 shrink-0" />
            <span>Client Area</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#1C1C22] border border-white/10 text-white hover:bg-[#25252D] transition-colors duration-200 cursor-pointer shrink-0"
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

      {/* Mobile Full-Width Solid Dark Navigation Drawer (zero blur for zero scroll lag) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="lg:hidden overflow-hidden bg-[#16161A] border-b border-white/10"
          >
            <div className="px-5 py-4 flex flex-col gap-1">
              {[
                { label: 'Services', href: '#services' },
                { label: 'Our Network', href: '#latest-work' },
                { label: 'About Us', href: '#advantages' },
                { label: 'Resources', href: '#portfolio' },
                { label: 'Reviews', href: '#testimonials' },
                { label: 'FAQ', href: '#faq' },
                { label: 'Contact', href: '#footer' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-3 px-3 rounded-xl text-[15px] font-medium text-white/85 hover:text-white hover:bg-white/[0.06] transition-colors duration-150"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#9553FF]" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
