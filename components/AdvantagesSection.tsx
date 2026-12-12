'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowDownRight, Users, SlidersHorizontal } from 'lucide-react';
import teamBanner from '@/src/assets/images/team_office_meeting_1797115315052.jpg';
import heroPortrait from '@/src/assets/images/hero_man_laptop_1797115314640.jpg';
import womanPortrait from '@/src/assets/images/collaborate_woman_laptop_1797115315964.jpg';
import footerMan from '@/src/assets/images/footer_man_pointing_1797115318162.jpg';

const teamAvatars = [
  { src: heroPortrait, alt: 'Alex Chen — Principal Architect', pos: 'object-top' },
  { src: womanPortrait, alt: 'Sarah Lin — Product Lead', pos: 'object-top' },
  { src: footerMan, alt: 'David Park — Cloud Director', pos: 'object-top' },
  { src: teamBanner, alt: 'Maya Patel — Engineering Manager', pos: 'object-center' },
];

export default function AdvantagesSection() {
  return (
    <section id="advantages" className="relative py-8 md:py-12">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          {/* Mobile Header Bar (visible below md where stepped notch simplifies) */}
          <div className="flex md:hidden items-center justify-between mb-4">
            <span className="font-display font-semibold text-xl text-white">
              Our Team
            </span>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2.5">
                {teamAvatars.map((avatar, i) => (
                  <div
                    key={i}
                    className="relative w-9 h-9 rounded-full overflow-hidden ring-2 ring-[#121214]"
                  >
                    <Image
                      src={avatar.src}
                      alt={avatar.alt}
                      fill
                      referrerPolicy="no-referrer"
                      sizes="36px"
                      className={`object-cover ${avatar.pos}`}
                    />
                  </div>
                ))}
              </div>
              <a
                href="#services"
                aria-label="Scroll to services"
                className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center text-white/80 hover:border-[#9553FF] hover:text-white transition-colors"
              >
                <ArrowDownRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Main Large Rounded Media Showcase Card */}
          <div className="relative w-full min-h-[480px] lg:min-h-[540px] rounded-[30px] overflow-hidden bg-[#1A1A1E] flex flex-col justify-end">
            <Image
              src={teamBanner}
              alt="Innotec software engineers collaborating on interface architecture"
              fill
              referrerPolicy="no-referrer"
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover object-center"
            />
            {/* Measured dark contrast scrim for crisp readability */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D10]/90 via-[#0D0D10]/35 to-black/15" />

            {/* Desktop Top-Right Stepped Concave Notch Housing "Our Team" + Avatars + Arrow */}
            <div className="hidden md:flex items-center gap-5 bg-[#121214] absolute -top-[1px] -right-[1px] pl-7 pr-2 pt-1 pb-4 rounded-bl-[32px] z-20">
              {/* Concave corner fillet on the left of the notch */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 -left-[28px] w-[28px] h-[28px]"
                style={{
                  background:
                    'radial-gradient(circle at 0% 100%, transparent 28px, #121214 28.5px)',
                }}
              />
              {/* Concave corner fillet below the right edge of the notch */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-[28px] right-0 w-[28px] h-[28px]"
                style={{
                  background:
                    'radial-gradient(circle at 0% 100%, transparent 28px, #121214 28.5px)',
                }}
              />

              <span className="font-display font-semibold text-xl lg:text-2xl text-white whitespace-nowrap">
                Our Team
              </span>

              <div className="flex -space-x-2.5">
                {teamAvatars.map((avatar, i) => (
                  <div
                    key={i}
                    className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-[#121214] bg-[#25252B]"
                  >
                    <Image
                      src={avatar.src}
                      alt={avatar.alt}
                      fill
                      referrerPolicy="no-referrer"
                      sizes="40px"
                      className={`object-cover ${avatar.pos}`}
                    />
                  </div>
                ))}
              </div>

              <a
                href="#services"
                aria-label="Explore our services"
                className="group w-11 h-11 rounded-full border border-white/25 hover:border-[#9553FF] hover:bg-[#9553FF]/15 text-white flex items-center justify-center transition-colors shrink-0"
              >
                <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </div>

            {/* Bottom Overlay Content: Why Choose Us + Two Glassmorphic Light Cards */}
            <div className="relative z-10 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
              {/* Left Headline Lockup */}
              <div className="lg:col-span-4 pb-1">
                <span className="inline-block rounded-full bg-[#9553FF] text-white text-xs font-medium px-4 py-1.5 mb-3 shadow-md">
                  Why Choose Us
                </span>
                <h2 className="font-display font-bold uppercase tracking-tight leading-[1.08] text-3xl sm:text-4xl text-white">
                  OUR
                  <br />
                  ADVANTAGES
                </h2>
              </div>

              {/* Glassmorphic Card 1: Team of Experts */}
              <div className="lg:col-span-4 rounded-[22px] bg-white/90 backdrop-blur-md border border-white/60 p-5 sm:p-6 text-[#141414] shadow-xl">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#141414]/[0.06] flex items-center justify-center shrink-0 mt-0.5">
                    <Users className="w-5 h-5 text-[#141414]" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base sm:text-lg text-[#141414]">
                      Team of Experts
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#3D3D44]">
                      Our expert team of tech enthusiasts and industry veterans,
                      dedicated to shaping cutting-edge solutions for your
                      success.
                    </p>
                  </div>
                </div>
              </div>

              {/* Glassmorphic Card 2: Personalization */}
              <div className="lg:col-span-4 rounded-[22px] bg-white/90 backdrop-blur-md border border-white/60 p-5 sm:p-6 text-[#141414] shadow-xl">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#141414]/[0.06] flex items-center justify-center shrink-0 mt-0.5">
                    <SlidersHorizontal className="w-5 h-5 text-[#141414]" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base sm:text-lg text-[#141414]">
                      Personalization
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#3D3D44]">
                      We excel in tailoring solutions to your unique needs,
                      ensuring a personalized experience that aligns with your
                      requirements.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
