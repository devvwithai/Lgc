'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Instagram, Facebook, Linkedin } from 'lucide-react';
import footerMan from '@/src/assets/images/footer_man_pointing_1797115318162.jpg';
import { FooterOrganicBackdrop } from './OrganicShapes';

interface FooterSectionProps {
  onOpenModal: (topic?: string) => void;
}

export default function FooterSection({ onOpenModal }: FooterSectionProps) {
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
          className="relative w-full max-w-full drop-shadow-[0_20px_44px_rgba(0,0,0,0.28)]"
        >
          {/* Mobile/Tablet Custom Inline SVG Stepped Silhouette (zero CSS box fallback!) */}
          <div className="lg:hidden absolute inset-0 z-0">
            <FooterOrganicBackdrop variant="mobile" />
          </div>

          {/* Desktop Custom Inline SVG Stepped Silhouette */}
          <div className="hidden lg:block absolute inset-0 z-0">
            <FooterOrganicBackdrop variant="desktop" />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[330px]">
            {/* Left Links + Centered Social Row — cleared below top-right SVG step on phones/tablets */}
            <div className="lg:col-span-7 px-6 pb-6 pt-24 sm:px-9 sm:pb-9 sm:pt-24 lg:p-12 flex flex-col justify-between min-w-0">
              <div className="grid grid-cols-2 gap-5 sm:gap-10 w-full max-w-[420px]">
                {/* Menu Column */}
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-base sm:text-lg text-white mb-3.5 sm:mb-4">
                    Menu
                  </h3>
                  <ul className="space-y-2.5 text-[13px] sm:text-sm text-white/88">
                    <li>
                      <button
                        type="button"
                        onClick={() => onOpenModal('Hosting Sales Inquiry')}
                        className="hover:text-white hover:underline underline-offset-4 transition-colors cursor-pointer"
                      >
                        Contact us
                      </button>
                    </li>
                    <li>
                      <a
                        href="#services"
                        className="hover:text-white hover:underline underline-offset-4 transition-colors"
                      >
                        Hosting Plans
                      </a>
                    </li>
                    <li>
                      <a
                        href="#portfolio"
                        className="hover:text-white hover:underline underline-offset-4 transition-colors"
                      >
                        Network
                      </a>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => onOpenModal('Acceptable Use & Privacy Policy')}
                        className="hover:text-white hover:underline underline-offset-4 transition-colors cursor-pointer"
                      >
                        Privacy Policy
                      </button>
                    </li>
                  </ul>
                </div>

                {/* Support Column */}
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-base sm:text-lg text-white mb-3.5 sm:mb-4">
                    Support
                  </h3>
                  <ul className="space-y-2.5 text-[13px] sm:text-sm text-white/88">
                    <li>
                      <a
                        href="#faq"
                        className="hover:text-white hover:underline underline-offset-4 transition-all duration-300 ease-in-out"
                      >
                        Help Center
                      </a>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => onOpenModal('Network Uptime & Status Inquiry')}
                        className="hover:text-white hover:underline underline-offset-4 transition-all duration-300 ease-in-out cursor-pointer text-left"
                      >
                        Network Status
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => onOpenModal('Terms of Service')}
                        className="hover:text-white hover:underline underline-offset-4 transition-all duration-300 ease-in-out cursor-pointer text-left"
                      >
                        Terms of Service
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => onOpenModal('SLA & Privacy Policy')}
                        className="hover:text-white hover:underline underline-offset-4 transition-all duration-300 ease-in-out cursor-pointer text-left"
                      >
                        Uptime SLA
                      </button>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Social Links Row */}
              <div className="mt-8 sm:mt-10 flex items-center gap-4 lg:justify-end lg:pr-4">
                <a
                  href="#footer"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenModal('Connect with Legacy Cloud on Instagram');
                  }}
                  aria-label="Legacy Cloud on Instagram"
                  className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-md hover:bg-white/25 text-white flex items-center justify-center transition-all duration-300 ease-in-out hover:scale-105"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="#footer"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenModal('Connect with Legacy Cloud on Facebook');
                  }}
                  aria-label="Legacy Cloud on Facebook"
                  className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-md hover:bg-white/25 text-white flex items-center justify-center transition-all duration-300 ease-in-out hover:scale-105"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="#footer"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenModal('Connect with Legacy Cloud on LinkedIn');
                  }}
                  aria-label="Legacy Cloud on LinkedIn"
                  className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-md hover:bg-white/25 text-white flex items-center justify-center transition-all duration-300 ease-in-out hover:scale-105"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Right Portrait Column — organically feathered into the curved SVG backdrop on mobile AND desktop */}
            <div className="lg:col-span-5 relative aspect-[4/3.6] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[340px] lg:mt-[76px] overflow-hidden rounded-b-[30px] lg:rounded-bl-none lg:rounded-tr-[40px] lg:rounded-br-[40px]">
              {/* Mobile top-edge feather mask */}
              <div
                className="lg:hidden relative w-full h-full"
                style={{
                  WebkitMaskImage:
                    'linear-gradient(to bottom, transparent 0%, #000 20%, #000 100%)',
                  maskImage:
                    'linear-gradient(to bottom, transparent 0%, #000 20%, #000 100%)',
                }}
              >
                <Image
                  src={footerMan}
                  alt="Legacy Cloud hosting specialist smiling and pointing toward links"
                  fill
                  referrerPolicy="no-referrer"
                  sizes="100vw"
                  className="object-cover object-top"
                />
              </div>

              {/* Desktop left-edge feather mask */}
              <div
                className="hidden lg:block relative w-full h-full"
                style={{
                  WebkitMaskImage:
                    'linear-gradient(to right, transparent 0%, #000 18%, #000 100%)',
                  maskImage:
                    'linear-gradient(to right, transparent 0%, #000 18%, #000 100%)',
                }}
              >
                <Image
                  src={footerMan}
                  alt="Legacy Cloud hosting specialist smiling and pointing toward links"
                  fill
                  referrerPolicy="no-referrer"
                  sizes="480px"
                  className="object-cover object-top"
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
