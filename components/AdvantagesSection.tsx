'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowDownRight, Users, SlidersHorizontal } from 'lucide-react';
import teamBanner from '@/src/assets/images/team_office_meeting_1797115315052.jpg';
import legacyPurpleHands from '@/src/assets/images/legacy_purple_hands_1797206350919.jpg';
import heroPortrait from '@/src/assets/images/hero_man_laptop_1797115314640.jpg';
import womanPortrait from '@/src/assets/images/collaborate_woman_laptop_1797115315964.jpg';
import footerMan from '@/src/assets/images/footer_man_pointing_1797115318162.jpg';
import { AdvantagesOrganicClipFrame } from './OrganicShapes';

const teamAvatars = [
  { src: heroPortrait, alt: 'Alex Chen — Systems Architect', pos: 'object-top' },
  { src: womanPortrait, alt: 'Sarah Lin — Network Director', pos: 'object-top' },
  { src: footerMan, alt: 'David Park — DDoS Security Lead', pos: 'object-top' },
  { src: teamBanner, alt: 'Maya Patel — Hosting Operations', pos: 'object-center' },
];

export default function AdvantagesSection() {
  return (
    <section
      id="advantages"
      className="relative w-full max-w-full overflow-hidden py-6 sm:py-8 md:py-12"
    >
      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-full"
        >
          {/* Top-Right "Our Team" + Avatar Cluster + Arrow: stacked cleanly above card on phones to avoid clipping, nestled inside S-curve notch on md+ */}
          <div className="mb-3 md:mb-0 md:absolute md:top-0 md:right-1 z-30 flex items-center justify-between md:justify-end gap-3 sm:gap-4 md:gap-5 w-full md:w-auto">
            <span className="font-display font-semibold text-base sm:text-xl md:text-2xl text-white whitespace-nowrap">
              Our Team
            </span>

            <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
              <div className="flex -space-x-2 sm:-space-x-2.5">
                {teamAvatars.map((avatar, i) => (
                  <div
                    key={i}
                    className="relative w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full overflow-hidden ring-2 ring-[#121214] bg-[#25252B] shadow-md transition-transform duration-300 ease-in-out hover:-translate-y-0.5"
                  >
                    <Image
                      src={avatar.src}
                      alt={avatar.alt}
                      fill
                      referrerPolicy="no-referrer"
                      sizes="44px"
                      className={`object-cover ${avatar.pos}`}
                    />
                  </div>
                ))}
              </div>

              <a
                href="#services"
                aria-label="Explore our services"
                className="group w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full border border-white/25 hover:border-[#9553FF]/55 hover:bg-[#9553FF]/[0.08] text-white flex items-center justify-center transition-all duration-300 ease-in-out shrink-0"
              >
                <ArrowDownRight className="w-4 h-4 transition-transform duration-300 ease-in-out group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Sculpted Pixel-Exact Inline SVG Clip-Path Media Card */}
          <AdvantagesOrganicClipFrame className="relative w-full min-h-[540px] sm:min-h-[520px] lg:min-h-[560px] overflow-hidden bg-[#8A3FFF] flex flex-col justify-end">
            <Image
              src={legacyPurpleHands}
              alt="Two hands reaching toward each other in silhouette against a vibrant Legacy Cloud purple backdrop"
              fill
              referrerPolicy="no-referrer"
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover object-[50%_38%] md:object-[50%_40%]"
            />

            {/* Soft dark bottom scrim so cards and lockup pop while matching the website purple tone */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121214]/76 via-[#121214]/18 to-transparent" />

            {/* Bottom Overlay Content: Lightweight Frosted Glass Pill, Dark Card & Two White Cards (zero backdrop-blur for silky mobile FPS) */}
            <div className="relative z-10 pt-36 sm:pt-44 lg:pt-0 p-4 sm:p-7 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-5 items-end">
              {/* Left Lockup with frosted purple pill + frosted dark glass card */}
              <div className="lg:col-span-4 flex flex-col items-start min-w-0">
                <span className="inline-block rounded-full bg-[#9553FF]/82 border border-white/30 text-white text-[11px] sm:text-xs font-medium px-4 sm:px-5 py-1.5 mb-2 shadow-[0_6px_18px_rgba(16,10,32,0.28),inset_0_1px_0_rgba(255,255,255,0.34)]">
                  Why Choose Us
                </span>
                <div className="rounded-[18px] sm:rounded-[20px] bg-[#121216]/76 bg-gradient-to-b from-white/[0.08] via-white/[0.02] to-transparent border border-white/20 px-5 py-3.5 sm:px-6 sm:py-4 shadow-[0_14px_32px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.22)] max-w-full">
                  <h2 className="font-display font-bold uppercase tracking-tight leading-[1.08] text-xl sm:text-3xl lg:text-[32px] text-white">
                    BUILT FOR
                    <br />
                    REAL SPEED
                  </h2>
                </div>
              </div>

              {/* Lightweight Frosted White Glass Card 1: Real Humans, 24/7 */}
              <div className="lg:col-span-4 w-full max-w-full rounded-[20px] sm:rounded-[22px] bg-white/[0.84] hover:bg-white/[0.88] border border-white/65 p-4 sm:p-6 text-[#141414] shadow-[0_14px_34px_rgba(16,10,32,0.22),inset_0_1px_0_rgba(255,255,255,0.9)] transition-[transform,background-color,border-color] duration-200 ease-out hover:-translate-y-0.5">
                <div className="flex items-start gap-3 sm:gap-3.5">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#141414]/[0.07] border border-[#141414]/[0.07] flex items-center justify-center shrink-0 mt-0.5">
                    <Users className="w-4 h-4 sm:w-5 sm:h-5 text-[#141414]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display font-bold text-[15px] sm:text-lg text-[#141414]">
                      Real Humans, 24/7
                    </h3>
                    <p className="mt-1 sm:mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#2A2A32]">
                      No endless robot replies or copy-paste tickets. Talk
                      straight to friendly techs who play games, write code, and
                      get your server sorted fast.
                    </p>
                  </div>
                </div>
              </div>

              {/* Lightweight Frosted White Glass Card 2: Upgrade In Seconds */}
              <div className="lg:col-span-4 w-full max-w-full rounded-[20px] sm:rounded-[22px] bg-white/[0.84] hover:bg-white/[0.88] border border-white/65 p-4 sm:p-6 text-[#141414] shadow-[0_14px_34px_rgba(16,10,32,0.22),inset_0_1px_0_rgba(255,255,255,0.9)] transition-[transform,background-color,border-color] duration-200 ease-out hover:-translate-y-0.5">
                <div className="flex items-start gap-3 sm:gap-3.5">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#141414]/[0.07] border border-[#141414]/[0.07] flex items-center justify-center shrink-0 mt-0.5">
                    <SlidersHorizontal className="w-4 h-4 sm:w-5 sm:h-5 text-[#141414]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display font-bold text-[15px] sm:text-lg text-[#141414]">
                      Upgrade In Seconds
                    </h3>
                    <p className="mt-1 sm:mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#2A2A32]">
                      Adding a huge modpack or seeing a sudden traffic jump?
                      Bump up your RAM, CPU, or storage right from your
                      dashboard without losing a single file.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </AdvantagesOrganicClipFrame>
        </motion.div>
      </div>
    </section>
  );
}
