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
    <section className="relative pt-8 pb-14 md:pt-12 md:pb-20">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Headline, Pill Input, Body, Trust Logos */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col"
          >
            <h1 className="font-display font-bold uppercase tracking-[-0.02em] leading-[1.1] text-[clamp(2.35rem,4.3vw,3.6rem)] text-white text-balance">
              YOUR <span className="text-[#9553FF]">PARTNER</span> FOR
              <br />
              COMPREHENSIVE <span className="text-[#9553FF]">IT</span>
              <br />
              SOLUTIONS
            </h1>

            {/* Pill Problem Input + Cream Let's Talk CTA */}
            <form
              onSubmit={handleSubmit}
              className="mt-8 w-full max-w-[490px] flex items-center bg-[#232327] border border-white/[0.08] rounded-full p-1.5 pl-6 shadow-lg focus-within:border-[#9553FF]/60 transition-colors"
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
                className="flex-1 min-w-0 bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none pr-3"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#F3DEC8] hover:bg-[#F9EBDC] text-[#141414] font-semibold text-xs sm:text-[13px] pl-5 pr-1.5 py-1.5 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Let&apos;s Talk</span>
                <span className="w-7 h-7 rounded-full bg-[#141414] text-white flex items-center justify-center">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </form>

            {/* Value Proposition Copy */}
            <p className="mt-6 text-sm leading-[1.7] text-white/55 max-w-[475px]">
              We offer services such as custom software development, cloud
              computing strategies, cybersecurity solutions, and digital
              transformation consultancy. We empower businesses with technology
              to enhance productivity, security, and overall operational
              excellence.
            </p>

            {/* Muted Enterprise Partner Strip */}
            <div className="mt-10 pt-2 flex flex-wrap items-center gap-8 sm:gap-11">
              <IbmWordmark muted />
              <MicrosoftWordmark muted />
              <CiscoWordmark muted />
            </div>
          </motion.div>

          {/* Right Column: Signature Purple Organic Cutout Hero Visual */}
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
            <div className="relative w-full aspect-[4/4.2] max-w-[460px] mx-auto lg:ml-auto">
              {/* Main Vibrant Purple Rounded Card */}
              <div className="relative w-full h-full rounded-[32px] overflow-hidden bg-gradient-to-br from-[#8942FF] via-[#9D5DFF] to-[#B684FF] shadow-[0_24px_80px_rgba(149,83,255,0.22)]">
                <Image
                  src={heroPortrait}
                  alt="Innotec lead software architect holding a laptop"
                  fill
                  priority
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover object-top scale-[1.03]"
                />
                {/* Subtle organic luminous rim */}
                <div className="pointer-events-none absolute inset-0 rounded-[32px] ring-1 ring-inset ring-white/15" />
              </div>

              {/* Signature Top-Left Organic Concave Cutout Notch */}
              <div className="absolute -top-[1px] -left-[1px] w-[86px] h-[86px] bg-[#121214] rounded-br-[34px] flex items-start justify-start pt-1.5 pl-1.5 z-10">
                {/* Smooth concave corner scoop (right of notch) */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 -right-[28px] w-[28px] h-[28px]"
                  style={{
                    background:
                      'radial-gradient(circle at 100% 100%, transparent 28px, #121214 28.5px)',
                  }}
                />
                {/* Smooth concave corner scoop (below notch) */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-[28px] left-0 w-[28px] h-[28px]"
                  style={{
                    background:
                      'radial-gradient(circle at 100% 100%, transparent 28px, #121214 28.5px)',
                  }}
                />

                {/* Circular Cream Scroll Trigger Button */}
                <a
                  href="#advantages"
                  aria-label="Explore our team and advantages"
                  className="group w-14 h-14 rounded-full bg-[#F3DEC8] hover:bg-[#F9EBDC] text-[#141414] flex items-center justify-center shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95"
                >
                  <ArrowDownRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
