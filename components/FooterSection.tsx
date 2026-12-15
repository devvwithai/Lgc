'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Instagram, Facebook, Linkedin } from 'lucide-react';
import { FooterOrganicBackdrop } from './OrganicShapes';
import { DiscordIcon } from './BrandMarks';

const menuLinks = [
  { label: 'Contact Us', href: '#footer' },
  { label: 'Hosting Plans', href: '#services' },
  { label: 'Our Network', href: '#portfolio' },
  { label: 'Reviews', href: '#testimonials' },
];

const hostingLinks = [
  { label: 'Minecraft Hosting', href: '#services' },
  { label: 'VPS / VDS', href: '#services' },
  { label: 'Dedicated Servers', href: '#services' },
  { label: 'Lavalink & Bot Hosting', href: '#services' },
  { label: 'Game Servers', href: '#services' },
  { label: 'AI Servers', href: '#services' },
  { label: 'Web Hosting & Domains', href: '#services' },
];

const supportLinks = [
  { label: 'Help Center', href: '#faq' },
  { label: 'Network Status', href: '#portfolio' },
  { label: 'Terms of Service', href: '#footer' },
  { label: 'Privacy Policy', href: '#footer' },
  { label: 'Refund Policy', href: '#footer' },
  { label: 'Uptime SLA', href: '#footer' },
];

export default function FooterSection() {
  return (
    <footer
      id="footer"
      className="relative w-full max-w-full overflow-hidden pt-6 pb-10 sm:pt-10 sm:pb-14 md:pt-14 md:pb-16"
    >
      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-full drop-shadow-[0_20px_44px_rgba(130,55,255,0.22)]"
        >
          {/* Mobile/Tablet Custom Inline SVG Stepped Silhouette (zero CSS box fallback!) */}
          <div className="lg:hidden absolute inset-0 z-0">
            <FooterOrganicBackdrop variant="mobile" />
          </div>

          {/* Desktop Custom Inline SVG Stepped Silhouette */}
          <div className="hidden lg:block absolute inset-0 z-0">
            <FooterOrganicBackdrop variant="desktop" />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[395px]">
            {/* Left 3 Link Columns + Social Icons Row — cleared below top-right SVG step on phones/tablets */}
            <div className="lg:col-span-8 px-5 pb-4 pt-20 sm:px-8 sm:pb-8 sm:pt-22 lg:pl-12 lg:pr-4 lg:py-11 flex flex-col justify-between min-w-0">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-5 gap-y-6 sm:gap-x-6 lg:gap-x-8 w-full">
                {/* Column 1: Menu */}
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-sm sm:text-base text-white mb-3">
                    Menu
                  </h3>
                  <ul className="space-y-2 text-[12.5px] sm:text-[13px] text-white/88">
                    {menuLinks.map((link) => (
                      <li key={link.label} className="min-w-0">
                        <a
                          href={link.href}
                          className="inline-block leading-snug hover:text-white hover:underline underline-offset-4 transition-colors break-words"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 2: Hosting Services */}
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-sm sm:text-base text-white mb-3">
                    Hosting Services
                  </h3>
                  <ul className="space-y-2 text-[12.5px] sm:text-[13px] text-white/88">
                    {hostingLinks.map((link) => (
                      <li key={link.label} className="min-w-0">
                        <a
                          href={link.href}
                          className="inline-block leading-snug hover:text-white hover:underline underline-offset-4 transition-colors break-words"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 3: Support & Legal (single clean left-aligned vertical stack on all screen sizes) */}
                <div className="col-span-2 sm:col-span-1 min-w-0 pt-2 border-t border-white/15 sm:pt-0 sm:border-t-0">
                  <h3 className="font-display font-bold text-sm sm:text-base text-white mb-3">
                    Support &amp; Legal
                  </h3>
                  <ul className="space-y-2 text-[12.5px] sm:text-[13px] text-white/88">
                    {supportLinks.map((link) => (
                      <li key={link.label} className="min-w-0">
                        <a
                          href={link.href}
                          className="inline-block leading-snug hover:text-white hover:underline underline-offset-4 transition-colors break-words"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Social Links Row: Discord, Instagram, Facebook, LinkedIn */}
              <div className="mt-10 sm:mt-12 lg:mt-14 pt-1 flex items-center gap-3 sm:gap-3.5">
                <a
                  href="#footer"
                  aria-label="Legacy Cloud on Discord"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-white flex items-center justify-center transition-[background-color,transform] duration-200 ease-out hover:scale-105 active:scale-95"
                >
                  <DiscordIcon className="w-5 h-5" />
                </a>
                <a
                  href="#footer"
                  aria-label="Legacy Cloud on Instagram"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-white flex items-center justify-center transition-[background-color,transform] duration-200 ease-out hover:scale-105 active:scale-95"
                >
                  <Instagram className="w-[18px] h-[18px] sm:w-5 sm:h-5" />
                </a>
                <a
                  href="#footer"
                  aria-label="Legacy Cloud on Facebook"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-white flex items-center justify-center transition-[background-color,transform] duration-200 ease-out hover:scale-105 active:scale-95"
                >
                  <Facebook className="w-[18px] h-[18px] sm:w-5 sm:h-5" />
                </a>
                <a
                  href="#footer"
                  aria-label="Legacy Cloud on LinkedIn"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-white flex items-center justify-center transition-[background-color,transform] duration-200 ease-out hover:scale-105 active:scale-95"
                >
                  <Linkedin className="w-[18px] h-[18px] sm:w-5 sm:h-5" />
                </a>
              </div>
            </div>

            {/* Right Baymax Peeking Column — enlarged transparent cutout blended naturally with soft purple glow */}
            <div className="lg:col-span-4 relative flex items-end justify-end h-[275px] sm:h-[320px] lg:h-auto lg:min-h-[340px] lg:mt-[76px] overflow-hidden rounded-b-[30px] lg:rounded-bl-none lg:rounded-tr-[40px] lg:rounded-br-[40px]">
              {/* Soft ambient purple glow behind Baymax */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 bottom-0 w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] rounded-full bg-[#7C2DF8]/30"
                style={{
                  maskImage:
                    'radial-gradient(circle at 75% 70%, #000 0%, transparent 72%)',
                  WebkitMaskImage:
                    'radial-gradient(circle at 75% 70%, #000 0%, transparent 72%)',
                }}
              />

              <div className="relative w-full h-full">
                <Image
                  src="/assets/aistudio/backgroundremove_vleclub__2__3e3f0d8b.png"
                  alt="Baymax waving hello from the side of Legacy Cloud footer"
                  fill
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 640px) 300px, (max-width: 1024px) 340px, 420px"
                  className="object-contain object-right-bottom scale-[1.38] origin-bottom-right drop-shadow-[0_14px_28px_rgba(116,38,255,0.48)]"
                />
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left text-xs text-white/40 px-2">
          <span>&copy; 2026 Legacy Cloud. All rights reserved.</span>
          <span>Fast VPS, Dedicated, Game &amp; Bot Hosting — Built for You</span>
        </div>
      </div>
    </footer>
  );
}
