'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import {
  PaperMcWordmark,
  VirtualizorWordmark,
  CpanelWordmark,
  OpenCodeWordmark,
} from './BrandMarks';
import {
  HeroOrganicClipFrame,
  HeroOrganicBlobsOverlay,
} from './OrganicShapes';

export default function HeroSection() {
  const [problem, setProblem] = useState('');
  const prefersReducedMotion = useReducedMotion();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const target = document.getElementById('services');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    setProblem('');
  };

  return (
    <section className="relative w-full max-w-full overflow-hidden pt-6 pb-10 sm:pt-8 sm:pb-14 md:pt-12 md:pb-18">
      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 sm:gap-11 lg:gap-10 items-center">
          {/* Left Column: Headline, Pill Input, Body, Trust Strip */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col min-w-0 w-full max-w-full"
          >
            <h1 className="font-display font-bold uppercase tracking-[-0.025em] leading-[1.16] sm:leading-[1.09] text-[clamp(19px,5.65vw,27px)] sm:text-[42px] md:text-[50px] lg:text-[54px] xl:text-[58px] text-white break-words">
              YOUR <span className="text-[#9553FF]">SERVER.</span>
              <span className="sm:hidden"> </span>
              <br className="hidden sm:inline" />
              YOUR RULES.
              <br />
              ZERO <span className="text-[#9553FF]">LAG.</span>
            </h1>

            {/* Pill Server/Domain Finder + Warm Cream CTA */}
            <form
              onSubmit={handleSubmit}
              className="mt-6 sm:mt-8 w-full max-w-[495px] flex max-[359px]:flex-col max-[359px]:items-stretch max-[359px]:rounded-2xl max-[359px]:p-2.5 max-[359px]:gap-2 items-center bg-[#232327]/95 backdrop-blur-md border border-white/[0.09] rounded-full p-1.5 pl-4 sm:pl-6 shadow-lg focus-within:border-[#9553FF]/45 transition-all duration-300 ease-in-out"
            >
              <label htmlFor="hero-problem-input" className="sr-only">
                Find your perfect server or domain
              </label>
              <input
                id="hero-problem-input"
                type="text"
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                placeholder="Find your perfect server or domain..."
                className="flex-1 min-w-0 w-full bg-transparent text-[13px] sm:text-sm text-white placeholder:text-white/45 focus:outline-none pr-2 sm:pr-3 min-h-[40px]"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 sm:gap-2.5 rounded-full bg-[#F3DEC8] hover:bg-[#FAF0E4] text-[#141414] font-semibold text-xs sm:text-[13px] pl-3.5 sm:pl-5 pr-1.5 py-1.5 transition-all duration-300 ease-in-out hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Let&apos;s Go</span>
                <span className="w-7 h-7 rounded-full bg-[#141414] text-white flex items-center justify-center shrink-0">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </form>

            {/* Friendly Human Value Proposition Copy */}
            <p className="mt-5 sm:mt-6 text-[13.5px] sm:text-sm leading-[1.7] text-white/65 max-w-[485px]">
              Whether you&apos;re spinning up a Minecraft server with friends,
              running a Discord bot around the clock, or launching a fast VPS
              for your next build, we&apos;ve got you covered. Enjoy instant
              setup, built-in DDoS protection, and friendly 24/7 support from
              real humans who actually care.
            </p>

            {/* Muted Monochrome Tech Partner Strip — cleanly wraps on small phones */}
            <div className="mt-7 sm:mt-10 pt-2 flex flex-wrap items-center gap-x-6 gap-y-4 sm:gap-x-8 md:gap-x-9 w-full max-w-[520px] sm:max-w-none">
              <div className="shrink-0">
                <PaperMcWordmark />
              </div>
              <div className="shrink-0">
                <VirtualizorWordmark />
              </div>
              <div className="shrink-0">
                <CpanelWordmark />
              </div>
              <div className="shrink-0">
                <OpenCodeWordmark />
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
              {/* Subtle ambient purple tint */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-8 rounded-full bg-[#9553FF]/[0.08] blur-3xl"
              />

              {/* Sculpted Pixel-Exact Inline SVG Clip-Path Silhouette */}
              <HeroOrganicClipFrame className="relative w-full h-full overflow-hidden bg-gradient-to-br from-[#8336FF] via-[#9B56FF] to-[#B684FF] shadow-[0_18px_44px_rgba(149,83,255,0.09)]">
                {/* Flowing inline SVG organic purple wave blobs */}
                <HeroOrganicBlobsOverlay />

                <div className="relative z-10 w-full h-full pt-2.5 pb-2.5 sm:pt-3 sm:pb-3 pl-6 sm:pl-8 pr-2 sm:pr-3">
                  <motion.div
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : {
                            y: [3, -5, 3],
                            rotate: [-0.7, 0.85, -0.7],
                          }
                    }
                    transition={{
                      duration: 4.8,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="relative w-full h-full will-change-transform"
                  >
                    <Image
                      src="/assets/aistudio/astro_bot_purple.png"
                      alt="Legacy Cloud 3D robot mascot with glowing purple visor and cape"
                      fill
                      priority
                      referrerPolicy="no-referrer"
                      sizes="(max-width: 640px) 380px, (max-width: 1024px) 440px, 465px"
                      className="object-contain object-center drop-shadow-[0_18px_30px_rgba(32,8,78,0.42)]"
                    />
                  </motion.div>
                </div>
              </HeroOrganicClipFrame>

              {/* Clean Floating Arrow (zero circle background) that smoothly turns and glides diagonally outwards on hover */}
              <a
                href="#advantages"
                aria-label="Check out why players and devs love Legacy Cloud"
                className="group absolute top-1 left-1 sm:top-2 sm:left-2 z-20 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 flex items-center justify-center text-[#F3DEC8] hover:text-[#B47BFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9553FF]/60 rounded-lg transition-colors duration-300 ease-out"
              >
                <ArrowDownRight className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 stroke-[2.25] transition-all duration-300 ease-out group-hover:-rotate-180 group-hover:-translate-x-1.5 group-hover:-translate-y-1.5 group-hover:scale-105 group-hover:drop-shadow-[0_0_5px_rgba(149,83,255,0.22)]" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
