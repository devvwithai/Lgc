'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Instagram, Facebook, Linkedin } from 'lucide-react';
import footerMan from '@/src/assets/images/footer_man_pointing_1797115318162.jpg';

interface FooterSectionProps {
  onOpenModal: (topic?: string) => void;
}

export default function FooterSection({ onOpenModal }: FooterSectionProps) {
  return (
    <footer id="footer" className="relative pt-8 pb-12 md:pt-14 md:pb-16">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-[34px] overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.45)]"
          style={{
            background:
              'linear-gradient(125deg, #863BFF 0%, #9E5BFF 45%, #BE8BFF 78%, #E7C8E6 100%)',
          }}
        >
          {/* Stepped Organic Top-Right Dark Cutout matching the reference design */}
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute -top-1 -right-1 w-[170px] h-[54px] bg-[#121214] rounded-bl-[32px] z-20"
          >
            <span
              className="absolute top-0 -left-[26px] w-[26px] h-[26px]"
              style={{
                background:
                  'radial-gradient(circle at 0% 100%, transparent 26px, #121214 26.5px)',
              }}
            />
            <span
              className="absolute -bottom-[26px] right-0 w-[26px] h-[26px]"
              style={{
                background:
                  'radial-gradient(circle at 0% 100%, transparent 26px, #121214 26.5px)',
              }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[300px]">
            {/* Left Links + Bottom Center Social Row */}
            <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-between relative z-10">
              <div className="grid grid-cols-2 gap-10 max-w-[420px]">
                {/* Menu Column */}
                <div>
                  <h3 className="font-display font-bold text-lg text-white mb-4">
                    Menu
                  </h3>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-white/85">
                    <li>
                      <button
                        type="button"
                        onClick={() => onOpenModal('Contact Us')}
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
                        Services
                      </a>
                    </li>
                    <li>
                      <a
                        href="#portfolio"
                        className="hover:text-white hover:underline underline-offset-4 transition-colors"
                      >
                        Work
                      </a>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => onOpenModal('Privacy Policy Inquiry')}
                        className="hover:text-white hover:underline underline-offset-4 transition-colors cursor-pointer"
                      >
                        Privacy Policy
                      </button>
                    </li>
                  </ul>
                </div>

                {/* Support Column */}
                <div>
                  <h3 className="font-display font-bold text-lg text-white mb-4">
                    Support
                  </h3>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-white/85">
                    <li>
                      <a
                        href="#faq"
                        className="hover:text-white hover:underline underline-offset-4 transition-colors"
                      >
                        Help Center
                      </a>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => onOpenModal('Cookie Policy Inquiry')}
                        className="hover:text-white hover:underline underline-offset-4 transition-colors cursor-pointer"
                      >
                        Cookie Policy
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => onOpenModal('Terms of Services')}
                        className="hover:text-white hover:underline underline-offset-4 transition-colors cursor-pointer"
                      >
                        Terms of services
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => onOpenModal('Data & Privacy Policy')}
                        className="hover:text-white hover:underline underline-offset-4 transition-colors cursor-pointer"
                      >
                        Privacy Policy
                      </button>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Social Links Row */}
              <div className="mt-10 flex items-center gap-5 lg:justify-end lg:pr-6">
                <a
                  href="#footer"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenModal('Connect on Instagram');
                  }}
                  aria-label="Innotec on Instagram"
                  className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-all hover:scale-105"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="#footer"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenModal('Connect on Facebook');
                  }}
                  aria-label="Innotec on Facebook"
                  className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-all hover:scale-105"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="#footer"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenModal('Connect on LinkedIn');
                  }}
                  aria-label="Innotec on LinkedIn"
                  className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-all hover:scale-105"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Right Portrait Column */}
            <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-[340px]">
              <Image
                src={footerMan}
                alt="Innotec partner smiling and pointing toward navigation links"
                fill
                referrerPolicy="no-referrer"
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover object-top"
              />
              {/* Soft left edge gradient blend into the purple backdrop */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#AE75FF] via-[#AE75FF]/40 to-transparent"
              />
            </div>
          </div>
        </motion.div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40 px-2">
          <span>&copy; {new Date().getFullYear()} Innotec. All rights reserved.</span>
          <span>Comprehensive IT Solutions &amp; Digital Engineering</span>
        </div>
      </div>
    </footer>
  );
}
