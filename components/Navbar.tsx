'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  User,
  Server,
  Cpu,
  Gamepad2,
  Bot,
  Sparkles,
  Users,
  ShieldCheck,
  Layers,
  MessageSquare,
  HelpCircle,
  Mail,
  FileText,
} from 'lucide-react';
import { InnotecLogo } from './BrandMarks';

interface NavbarProps {
  onOpenModal: (topic?: string) => void;
}

type DropdownKey = 'Services' | 'About Us' | 'Resources' | 'Contact';

interface NavSubItem {
  label: string;
  href: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}

const navDropdowns: Record<DropdownKey, NavSubItem[]> = {
  Services: [
    {
      label: 'VPS & VDS Hosting',
      href: '#services',
      desc: 'Fast NVMe virtual servers with full root control',
      icon: Server,
    },
    {
      label: 'Dedicated & AI Servers',
      href: '#services',
      desc: 'Raw bare-metal boxes and GPU power all to yourself',
      icon: Cpu,
    },
    {
      label: 'Game Servers',
      href: '#services',
      desc: 'Lag-free Minecraft, FiveM, Rust & modded worlds',
      icon: Gamepad2,
    },
    {
      label: 'Bot, Web & Domains',
      href: '#services',
      desc: '24/7 Discord bots, Lavalink, websites & domains',
      icon: Bot,
    },
  ],
  'About Us': [
    {
      label: 'Why People Love Us',
      href: '#advantages',
      desc: 'Real human support and instant upgrades',
      icon: Sparkles,
    },
    {
      label: 'Our Community',
      href: '#clients',
      desc: 'Gamers, indie devs, and growing teams',
      icon: Users,
    },
    {
      label: 'Why Legacy Cloud',
      href: '#collaborate',
      desc: '99.99% uptime, DDoS shield & friendly help',
      icon: ShieldCheck,
    },
  ],
  Resources: [
    {
      label: 'Under the Hood',
      href: '#portfolio',
      desc: 'Fast global locations and an easy-to-use panel',
      icon: Layers,
    },
    {
      label: 'Community Reviews',
      href: '#testimonials',
      desc: 'Hear from real players, bot devs & makers',
      icon: MessageSquare,
    },
    {
      label: 'FAQ',
      href: '#faq',
      desc: 'Quick answers on uptime, DDoS, setup & domains',
      icon: HelpCircle,
    },
  ],
  Contact: [
    {
      label: 'Chat With Us',
      href: '#contact-action',
      desc: 'Need custom specs? Tell us what you are building',
      icon: Mail,
    },
    {
      label: 'Help & Policies',
      href: '#footer',
      desc: 'Help center, status, and simple terms',
      icon: FileText,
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
  const [mobileAccordion, setMobileAccordion] = useState<DropdownKey | null>(
    null,
  );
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
        setMobileOpen(false);
        setMobileAccordion(null);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        cancelCloseTimer();
        setOpenMenu(null);
        setMobileOpen(false);
        setMobileAccordion(null);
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
    setMobileAccordion(null);
    if (href === '#contact-action') {
      onOpenModal(label);
    }
  };

  const handleToggleMobile = () => {
    setMobileOpen((prev) => {
      if (prev) setMobileAccordion(null);
      return !prev;
    });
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

        {/* Zone 3: Client Area CTA (icon-only circle on mobile, full pill on desktop) + Mobile Drawer Toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              setMobileAccordion(null);
              onOpenModal('Client Area Access');
            }}
            aria-label="Client Area"
            title="Client Area"
            className="group inline-flex items-center justify-center lg:gap-2 w-9 h-9 sm:w-10 sm:h-10 lg:w-auto lg:h-auto lg:px-5 lg:py-2.5 rounded-full bg-[#F3DEC8] hover:bg-[#FAF0E4] text-[#141414] font-semibold text-[13px] transition-[transform,background-color,box-shadow] duration-200 ease-out hover:-translate-y-[1px] hover:shadow-[0_4px_14px_rgba(149,83,255,0.14)] active:translate-y-0 active:scale-[0.95] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9553FF]/60"
          >
            <User className="w-4 h-4 transition-transform duration-200 group-hover:scale-105 shrink-0" />
            <span className="hidden lg:inline">Client Area</span>
          </button>

          <button
            type="button"
            onClick={handleToggleMobile}
            className={`lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border transition-[background-color,border-color,transform] duration-200 active:scale-[0.95] cursor-pointer shrink-0 ${
              mobileOpen
                ? 'bg-[#23232B] border-[#9553FF]/45 text-white'
                : 'bg-[#1C1C22] border-white/10 text-white hover:bg-[#25252D]'
            }`}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -60, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 60, opacity: 0 }}
                  transition={{ duration: 0.14, ease: 'easeOut' }}
                  className="inline-flex items-center justify-center"
                >
                  <X className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 60, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -60, opacity: 0 }}
                  transition={{ duration: 0.14, ease: 'easeOut' }}
                  className="inline-flex items-center justify-center"
                >
                  <Menu className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile Full-Width Solid Dark Accordion Navigation Drawer (zero blur for zero scroll lag) */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden bg-[#131317] border-b border-white/[0.08] shadow-[0_18px_36px_rgba(0,0,0,0.48)]"
          >
            <div className="px-4 sm:px-6 pt-3 pb-5 flex flex-col gap-1.5 max-h-[calc(100vh-4.25rem)] overflow-y-auto">
              {navItems.map((entry, idx) => {
                if (entry.type === 'link') {
                  return (
                    <motion.a
                      key={entry.label}
                      href={entry.href}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.18,
                        delay: idx * 0.025,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      onClick={() => handleLinkAction(entry.href, entry.label)}
                      className="group flex items-center justify-between py-3 px-3.5 rounded-2xl bg-[#18181E]/70 hover:bg-[#1E1E26] border border-white/[0.05] text-[15px] font-medium text-white/90 hover:text-white active:scale-[0.985] transition-[background-color,color,transform] duration-150"
                    >
                      <span>{entry.label}</span>
                      <span className="w-7 h-7 rounded-full bg-white/[0.04] group-hover:bg-[#9553FF]/15 text-white/55 group-hover:text-[#B47BFF] flex items-center justify-center transition-colors duration-150 shrink-0">
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
                      </span>
                    </motion.a>
                  );
                }

                const isExpanded = mobileAccordion === entry.label;
                return (
                  <motion.div
                    key={entry.label}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.18,
                      delay: idx * 0.025,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`rounded-2xl border transition-colors duration-200 ${
                      isExpanded
                        ? 'bg-[#191920] border-[#9553FF]/30'
                        : 'bg-[#18181E]/70 border-white/[0.05]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setMobileAccordion(isExpanded ? null : entry.label)
                      }
                      aria-expanded={isExpanded}
                      className="w-full flex items-center justify-between py-3 px-3.5 rounded-2xl text-[15px] font-medium text-left text-white/90 hover:text-white hover:bg-white/[0.03] active:scale-[0.985] transition-[background-color,color,transform] duration-150 cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                            isExpanded
                              ? 'bg-[#9553FF] scale-100'
                              : 'bg-white/25 scale-75'
                          }`}
                        />
                        <span
                          className={
                            isExpanded ? 'text-white' : 'text-white/90'
                          }
                        >
                          {entry.label}
                        </span>
                      </span>
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors duration-200 shrink-0 ${
                          isExpanded
                            ? 'bg-[#9553FF]/18 text-[#C296FF]'
                            : 'bg-white/[0.04] text-white/55'
                        }`}
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ease-out ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.2,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="px-2.5 pb-2.5 pt-1 border-t border-white/[0.06] mx-2">
                            <div className="flex flex-col gap-1 pt-1">
                              {navDropdowns[entry.label].map((sub) => {
                                const SubIcon = sub.icon;
                                return (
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
                                    className="group flex items-center gap-3 rounded-xl px-2.5 py-2.5 hover:bg-white/[0.05] active:scale-[0.985] transition-[background-color,transform] duration-150"
                                  >
                                    <span className="w-8 h-8 rounded-lg bg-[#9553FF]/10 border border-[#9553FF]/20 text-[#B47BFF] flex items-center justify-center shrink-0">
                                      <SubIcon className="w-4 h-4" />
                                    </span>
                                    <div className="min-w-0 flex-1">
                                      <div className="text-[13.5px] font-semibold text-white/95 group-hover:text-white leading-tight">
                                        {sub.label}
                                      </div>
                                      <div className="text-[11.5px] text-white/50 mt-0.5 leading-snug">
                                        {sub.desc}
                                      </div>
                                    </div>
                                    <ArrowUpRight className="w-3.5 h-3.5 text-white/30 group-hover:text-[#B47BFF] shrink-0 transition-colors duration-150" />
                                  </a>
                                );
                              })}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
