'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import heroPortrait from '@/src/assets/images/hero_man_laptop_1797115314640.jpg';
import {
  IbmWordmark,
  MicrosoftWordmark,
  CiscoWordmark,
} from './BrandMarks';
import {
  HeroOrganicClipDef,
  HeroOrganicBlobsOverlay,
} from './OrganicShapes';

interface HeroSectionProps {
  onOpenModal: (problemText?: string) => void;
}

export default function HeroSection({ onOpenModal }: HeroSectionProps) {
  const [problem, setProblem] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenModal(problem.trim() || 'Custom IT Consultation');
    setProblem('');
  };

  return (
    <section className="relative w-full max-w-full overflow-hidden pt-6 pb-10 sm:pt-8 sm:pb-14 md:pt-12 md:pb-18">
      <HeroOrganicClipDef id="hero-organic-clip" />

      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 sm:gap-11 lg:gap-10 items-center">
          {/* Left Column: Headline, Pill Input, Body, Trust Strip */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col min-w-0 w-full max-w-full"
          >
            <h1 className="font-display font-bold uppercase tracking-[-0.025em] leading-[1.09] text-[24px] min-[375px]:text-[28px] sm:text-[42px] md:text-[50px] lg:text-[54px] xl:text-[58px] text-white break-words">
              YOUR <span className="text-[#9553FF]">PARTNER</span> FOR
              <br />
              COMPREHENSIVE <span className="text-[#9553FF]">IT</span>
              <br />
              SOLUTIONS
            </h1>

            {/* Pill Problem Input + Warm Cream Let's Talk CTA */}
            <form
              onSubmit={handleSubmit}
              className="mt-6 sm:mt-8 w-full max-w-[495px] flex max-[359px]:flex-col max-[359px]:items-stretch max-[359px]:rounded-2xl max-[359px]:p-2.5 max-[359px]:gap-2 items-center bg-[#232327]/95 backdrop-blur-md border border-white/[0.09] rounded-full p-1.5 pl-4 sm:pl-6 shadow-xl focus-within:border-[#9553FF]/70 transition-all duration-300 ease-in-out"
            >
              <label htmlFor="hero-problem-input" className="sr-only">
                Enter your problem
              </label>
              <input
                id="hero-problem-input"
                type="text"
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                placeholder="Enter your problem"
                className="flex-1 min-w-0 w-full bg-transparent text-[13px] sm:text-sm text-white placeholder:text-white/45 focus:outline-none pr-2 sm:pr-3 min-h-[40px]"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 sm:gap-2.5 rounded-full bg-[#F3DEC8] hover:bg-[#FAF0E4] text-[#141414] font-semibold text-xs sm:text-[13px] pl-3.5 sm:pl-5 pr-1.5 py-1.5 transition-all duration-300 ease-in-out hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Let&apos;s Talk</span>
                <span className="w-7 h-7 rounded-full bg-[#141414] text-white flex items-center justify-center shrink-0">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </form>

            {/* Value Proposition Copy */}
            <p className="mt-5 sm:mt-6 text-[13.5px] sm:text-sm leading-[1.7] text-white/60 max-w-[480px]">
              We offer services such as custom software development, cloud
              computing strategies, cybersecurity solutions, and digital
              transformation consultancy. We empower businesses with technology
              to enhance productivity, security, and overall operational
              excellence.
            </p>

            {/* Muted Enterprise Partner Strip — cleanly wraps on small phones */}
            <div className="mt-7 sm:mt-10 pt-2 flex flex-wrap items-center justify-between sm:justify-start gap-x-4 gap-y-4 sm:gap-11 w-full max-w-[360px] sm:max-w-none">
              <div className="shrink-0 scale-90 sm:scale-100 origin-left">
                <IbmWordmark muted />
              </div>
              <div className="shrink-0 scale-90 sm:scale-100 origin-left">
                <MicrosoftWordmark muted />
              </div>
              <div className="shrink-0 scale-90 sm:scale-100 origin-left">
                <CiscoWordmark muted />
              </div>
            </div>
          </motion.div>

          {/* Right Column: Custom Inline SVG Organic L-Cutout + Multi-Layer Purple Blobs */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-5 relative"
          >
            <div className="relative w-full aspect-[4/4.25] max-w-[380px] sm:max-w-[440px] lg:max-w-[465px] mx-auto lg:ml-auto">
              {/* Ambient luminous purple halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 rounded-full bg-[#9553FF]/25 blur-3xl"
              />

              {/* Sculpted Inline SVG Clip-Path Silhouette (identical on mobile AND desktop!) */}
              <div
                className="relative w-full h-full overflow-hidden bg-gradient-to-br from-[#8336FF] via-[#9B56FF] to-[#B684FF] shadow-[0_24px_80px_rgba(149,83,255,0.28)]"
                style={{ clipPath: 'url(#hero-organic-clip)' }}
              >
                {/* Flowing inline SVG organic purple wave blobs */}
                <HeroOrganicBlobsOverlay />

                <Image
                  src={heroPortrait}
                  alt="Innotec lead software architect holding a laptop"
                  fill
                  priority
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 640px) 380px, (max-width: 1024px) 440px, 465px"
                  className="object-cover object-top scale-[1.03] mix-blend-normal"
                />

                {/* Subtle matching SVG organic lavender ribbon glaze for seamless depth */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-35 mix-blend-soft-light"
                >
                  <HeroOrganicBlobsOverlay />
                </div>
              </div>

              {/* Floating Warm Cream Circular Button nestled cleanly in the deep top-left concave scoop */}
              <a
                href="#advantages"
                aria-label="Explore our team and advantages"
                className="group absolute top-1 left-1 sm:top-2 sm:left-2 z-20 w-11 h-11 min-[390px]:w-12 min-[390px]:h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-[#F3DEC8] hover:bg-[#FAF0E4] text-[#141414] flex items-center justify-center shadow-[0_12px_32px_rgba(0,0,0,0.48)] ring-4 ring-[#121214] transition-all duration-300 ease-in-out hover:scale-105 active:scale-95"
              >
                <ArrowDownRight className="w-4 h-4 min-[390px]:w-5 min-[390px]:h-5 sm:w-6 sm:h-6 transition-transform duration-300 ease-in-out group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
