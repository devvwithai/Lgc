'use client';

import React, { useState } from 'react';
import Image, { StaticImageData } from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import womanPortrait from '@/src/assets/images/collaborate_woman_laptop_1797115315964.jpg';
import heroPortrait from '@/src/assets/images/hero_man_laptop_1797115314640.jpg';
import footerMan from '@/src/assets/images/footer_man_pointing_1797115318162.jpg';
import teamOffice from '@/src/assets/images/team_office_meeting_1797115315052.jpg';

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  accent: 'purple' | 'cream';
  avatar: StaticImageData;
  avatarPos: string;
}

const testimonialPages: Testimonial[][] = [
  [
    {
      quote:
        'Moving our 800-player Minecraft network to Legacy Cloud Game Servers was night and day. Zero TPS drops, instant modpack deploys, and their DDoS protection absorbed a huge attack without a single player disconnecting.',
      name: 'Marcus D.',
      role: 'Minecraft Network Owner',
      accent: 'purple',
      avatar: womanPortrait,
      avatarPos: 'object-top',
    },
    {
      quote:
        'I host three verified Discord bots and dedicated Lavalink nodes on Legacy Cloud Bot Hosting. Setup took under a minute, uptime has stayed rock solid at 99.99%, and support replies fast whenever I tweak configs.',
      name: 'Ryan K.',
      role: 'Discord Bot Developer',
      accent: 'cream',
      avatar: heroPortrait,
      avatarPos: 'object-top',
    },
    {
      quote:
        'We moved our web hosting, custom domains, and production VPS clusters onto Legacy Cloud. Page loads dropped by half, our VDS databases handle peak traffic effortlessly, and pricing is completely transparent.',
      name: 'Elena V.',
      role: 'CTO, ScaleCart Commerce',
      accent: 'purple',
      avatar: teamOffice,
      avatarPos: 'object-center',
    },
  ],
  [
    {
      quote:
        "Legacy Cloud's high-clock Dedicated Servers keep our modded Rust and FiveM worlds running silky smooth all wipe long. Automated backups and live console telemetry make server management effortless.",
      name: 'Devon T.',
      role: 'FiveM & Rust Server Admin',
      accent: 'cream',
      avatar: footerMan,
      avatarPos: 'object-top',
    },
    {
      quote:
        'Deploying GPU-backed AI servers with Legacy Cloud cut our compute bill by over 40% compared to hyperscale clouds—with faster NVMe disk I/O and direct access to real systems engineers.',
      name: 'Priya N.',
      role: 'ML Infrastructure Lead',
      accent: 'purple',
      avatar: womanPortrait,
      avatarPos: 'object-top',
    },
    {
      quote:
        'We run dozens of client websites, staging VPS nodes, and custom domain portfolios on Legacy Cloud. Instant 60-second provisioning and free automated SSL let our agency launch projects faster than ever.',
      name: 'Alex H.',
      role: 'Full-Stack Agency Founder',
      accent: 'cream',
      avatar: heroPortrait,
      avatarPos: 'object-top',
    },
  ],
];

export default function TestimonialsSection() {
  const [page, setPage] = useState(0);

  const handlePrev = () => {
    setPage((prev) => (prev === 0 ? testimonialPages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setPage((prev) => (prev === testimonialPages.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="testimonials"
      className="relative w-full max-w-full overflow-hidden pt-10 pb-12 sm:pt-12 sm:pb-16 md:pb-24 lg:-mt-8"
    >
      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-6">
          <h2 className="font-display font-bold uppercase tracking-tight leading-[1.1] text-2xl sm:text-3xl lg:text-[34px] text-white break-words">
            HERE IS WHAT OUR
            <br />
            CLIENTS HAVE TO SAY
          </h2>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonials"
              className="w-11 h-11 rounded-full border border-white/20 hover:border-white/50 text-white/60 hover:text-white flex items-center justify-center transition-all duration-300 ease-in-out hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonials"
              className="w-11 h-11 rounded-full border border-[#9553FF] text-[#9553FF] hover:bg-[#9553FF] hover:text-white flex items-center justify-center transition-all duration-300 ease-in-out hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 3 Dark Glassmorphic Testimonial Cards — compact & scannable on phones */}
        <div className="mt-7 sm:mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 lg:gap-6"
            >
              {testimonialPages[page].map((item) => (
                <article
                  key={item.name}
                  className="w-full max-w-full rounded-[22px] sm:rounded-[24px] bg-[#1B1B1F]/95 backdrop-blur-md border border-white/[0.07] p-5 sm:p-7 flex flex-col justify-between md:min-h-[290px] hover:border-white/15 hover:-translate-y-0.5 transition-all duration-300 ease-in-out"
                >
                  <div>
                    <Quote
                      className={`w-8 h-8 sm:w-10 sm:h-10 mb-3.5 sm:mb-5 rotate-180 ${
                        item.accent === 'purple'
                          ? 'text-[#9553FF]'
                          : 'text-[#F3DEC8]'
                      }`}
                      fill="currentColor"
                      aria-hidden="true"
                    />
                    <p className="text-[13px] leading-[1.7] text-white/78">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 sm:mt-7 pt-4 sm:pt-5 border-t border-white/[0.06] flex items-center gap-3.5">
                    <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden ring-2 ring-white/10 shrink-0">
                      <Image
                        src={item.avatar}
                        alt={item.name}
                        fill
                        referrerPolicy="no-referrer"
                        sizes="44px"
                        className={`object-cover ${item.avatarPos}`}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-display font-bold text-sm text-white truncate">
                        {item.name}
                      </div>
                      <div className="text-[11px] text-white/50 mt-0.5 truncate">
                        {item.role}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
