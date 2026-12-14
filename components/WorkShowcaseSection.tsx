'use client';

import React, { useState } from 'react';
import Image, { StaticImageData } from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Terminal,
  BarChart3,
} from 'lucide-react';
import portfolioLaptop from '@/src/assets/images/portfolio_dashboard_laptop_1797115316135.jpg';
import teamOffice from '@/src/assets/images/team_office_meeting_1797115315052.jpg';
import eshopxBags from '@/src/assets/images/eshopx_shopping_bags_1797115317069.jpg';
import {
  PortfolioOrganicBackdrop,
  LightBandTopWave,
  LightBandBottomWave,
} from './OrganicShapes';

export interface CaseStudy {
  id: string;
  title: string;
  industry: string;
  summary: string;
  challenge: string;
  solution: string;
  image: StaticImageData;
  imageAlt: string;
  metrics: { label: string; value: string }[];
  stack: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'craftrealms',
    title: 'CraftRealms Network',
    industry: 'Minecraft & Multiplayer Game Hosting',
    summary:
      'Moving to Legacy Cloud completely changed game nights for CraftRealms. Fast Ryzen nodes, smart DDoS protection, and nearby proxies wiped out lag spikes even with 1,200+ players online at once during weekend events.',
    challenge:
      'DDoS attacks and overloaded shared hosts kept tanking TPS right in the middle of big community events.',
    solution:
      'Set them up on dedicated Game Server nodes with NVMe storage, automatic backups, and always-on DDoS filtering.',
    image: eshopxBags,
    imageAlt: 'CraftRealms Network game hosting showcase',
    metrics: [
      { label: 'Uptime across every weekend launch', value: '99.99%' },
      { label: 'Lower average ping for players', value: '-58%' },
      {
        label: 'Always-on DDoS protection shielding every single game server.',
        value: '2.4 Tbps',
      },
    ],
    stack: ['Game Servers', 'Minecraft Proxies', 'DDoS Shield', 'NVMe Storage'],
  },
  {
    id: 'pulsebot',
    title: 'PulseBot Audio',
    industry: 'Discord Bot & Lavalink Hosting',
    summary:
      'PulseBot runs across 40,000+ Discord servers using our Bot Hosting, VPS, and VDS nodes paired with dedicated Lavalink relays. Zero laggy audio, super quick restarts, and clean 10 Gbps links keep the music going 24/7.',
    challenge:
      'Cheap shared bot hosts kept cutting out voice streams, dropping shards, and slowing down updates.',
    solution:
      'Moved their bots onto isolated VPS and Bot Hosting nodes with dedicated Lavalink relays and fast custom domains.',
    image: portfolioLaptop,
    imageAlt: 'PulseBot Audio live server panel on laptop',
    metrics: [
      { label: 'Nonstop 24/7 bot & Lavalink uptime', value: '99.98%' },
      { label: 'Faster bot restarts & responses', value: '+70%' },
      {
        label: 'Average time to spin up a brand-new server node.',
        value: '45s',
      },
    ],
    stack: ['Bot Hosting', 'Lavalink Nodes', 'KVM VPS / VDS', 'Custom Domains'],
  },
  {
    id: 'novaai',
    title: 'NovaAI Labs',
    industry: 'Dedicated & GPU AI Servers',
    summary:
      'NovaAI switched to our Dedicated Servers, GPU AI servers, and Web Hosting to run their models faster without giant surprise cloud bills. Unmetered bandwidth and free SSL on their domains made launching a breeze.',
    challenge:
      'Big-name cloud providers hit them with huge bandwidth bills and noisy shared GPUs that slowed everything down.',
    solution:
      'Handed them dedicated bare-metal AI servers with unmetered 10 Gbps ports, Gen4 NVMe drives, and simple domain DNS.',
    image: teamOffice,
    imageAlt: 'NovaAI Labs developer workspace',
    metrics: [
      { label: 'Faster AI model response times', value: '3.2x' },
      { label: 'Saved on monthly server bills', value: '-42%' },
      {
        label: 'Unmetered network speed included on every bare-metal box.',
        value: '10 Gbps',
      },
    ],
    stack: ['Dedicated Servers', 'GPU AI Servers', 'Web Hosting', 'Free DDoS Shield'],
  },
];

interface WorkShowcaseSectionProps {
  onSelectCaseStudy: (study: CaseStudy) => void;
}

const throughputBars = [
  { height: '38%', accent: false },
  { height: '58%', accent: false },
  { height: '46%', accent: false },
  { height: '78%', accent: true },
  { height: '64%', accent: false },
  { height: '92%', accent: true },
  { height: '74%', accent: false },
  { height: '86%', accent: true },
];

export default function WorkShowcaseSection({
  onSelectCaseStudy,
}: WorkShowcaseSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = caseStudies[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? caseStudies.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === caseStudies.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative w-full max-w-full overflow-hidden pt-4 sm:pt-6">
      {/* Off-White Band with inline SVG curved top shoulder divider emerging halfway behind Our Work */}
      <div className="relative w-full max-w-full">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[210px] sm:top-[220px] bottom-0 flex flex-col"
        >
          <LightBandTopWave />
          <div className="flex-1 bg-[#F3F3F5] -mt-px" />
        </div>

        {/* PART 1: OUR WORK (Sculpted Purple-to-Peach Inline SVG Card on BOTH mobile and desktop) */}
        <section
          id="portfolio"
          className="relative z-10 w-full max-w-full overflow-hidden pb-12 sm:pb-16 md:pb-20"
        >
          <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-full p-5 sm:p-8 lg:p-11 pb-24 sm:pb-24 lg:pb-14 drop-shadow-[0_18px_36px_rgba(20,16,32,0.16)]"
            >
              {/* Mobile/Tablet Custom Inline SVG Silhouette with bottom-right upward notch */}
              <div className="lg:hidden absolute inset-0 z-0">
                <PortfolioOrganicBackdrop variant="mobile" />
              </div>

              {/* Desktop Custom Inline SVG Silhouette with bottom-right upward notch */}
              <div className="hidden lg:block absolute inset-0 z-0">
                <PortfolioOrganicBackdrop variant="desktop" />
              </div>

              <div className="relative z-10">
                <span className="inline-block rounded-full bg-[#F3DEC8] text-[#141414] text-xs font-semibold px-6 py-1.5 mb-4 sm:mb-5 shadow-sm">
                  Under The Hood
                </span>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-10 items-start">
                  <div className="lg:col-span-5 min-w-0">
                    <h2 className="font-display font-bold uppercase tracking-tight leading-[1.1] text-2xl sm:text-3xl lg:text-[32px] text-white text-balance break-words">
                      HARDWARE BUILT
                      <br />
                      TO HANDLE
                      <br />
                      ANYTHING.
                    </h2>
                  </div>
                  <div className="lg:col-span-7">
                    <p className="text-xs sm:text-sm leading-relaxed text-white/92">
                      Take a quick look inside Legacy Cloud—snappy NVMe drives,
                      global low-ping locations, heavy-duty DDoS protection, and
                      a clean control panel that&apos;s actually easy to use.
                      Whether you&apos;re spinning up a VDS, a modded Minecraft
                      server, Lavalink audio nodes, AI servers, web hosting, or
                      your own domain, we keep things running smooth.
                    </p>
                  </div>
                </div>

                {/* Responsive Bento Collage: full-width stacked on narrow phones -> 2-col on sm -> 3-col desktop bento */}
                <div className="mt-7 sm:mt-9 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-3 sm:gap-4 items-stretch w-full max-w-full">
                  {/* Left Tile on Desktop / Bottom Wide on Mobile: Server Rack Hardware */}
                  <div className="w-full min-w-0 sm:col-span-2 md:col-span-3 order-3 md:order-1 relative min-h-[165px] sm:min-h-[200px] md:min-h-[232px] rounded-[18px] sm:rounded-[20px] overflow-hidden bg-[#14151B] text-left shadow-lg ring-1 ring-white/15">
                    <Image
                      src="/assets/aistudio/left_27031fd8.jpg"
                      alt="Legacy Cloud bare-metal data center server racks with status LEDs"
                      fill
                      referrerPolicy="no-referrer"
                      sizes="(max-width: 768px) 100vw, 280px"
                      className="object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-70" />
                  </div>

                  {/* Middle Stacked Column: Authentic Server Console Log + Clean Network Throughput Chart */}
                  <div className="w-full min-w-0 sm:col-span-2 md:col-span-4 order-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-3 sm:gap-3.5">
                    {/* Top Middle: Authentic Linux / PaperMC Server Boot Console */}
                    <div className="w-full min-w-0 relative rounded-[18px] sm:rounded-[20px] overflow-hidden bg-[#12131A] border border-white/15 p-3.5 text-left shadow-lg">
                      <div className="flex items-center justify-between gap-2 mb-2 pb-1.5 border-b border-white/[0.07]">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="w-2 h-2 rounded-full bg-[#FF5F56] shrink-0" />
                          <span className="w-2 h-2 rounded-full bg-[#FFBD2E] shrink-0" />
                          <span className="w-2 h-2 rounded-full bg-[#27C93F] shrink-0" />
                          <span className="ml-1.5 font-mono text-[9.5px] text-white/45 truncate">
                            root@nyc-ryzen-04:~
                          </span>
                        </div>
                        <Terminal className="w-3.5 h-3.5 text-white/40 shrink-0" />
                      </div>
                      <div className="font-mono text-[9.5px] leading-[1.52] text-white/75 space-y-0.5 select-none overflow-hidden">
                        <div className="truncate">
                          <span className="text-white/40">[14:02:11]</span>{' '}
                          <span className="text-[#82AAFF]">INFO</span> Paper
                          1.21.4 · Ryzen 9 7950X
                        </div>
                        <div className="truncate">
                          <span className="text-white/40">[14:02:11]</span>{' '}
                          <span className="text-[#C792EA]">MEM</span> 16384MB
                          DDR5 · NVMe Gen4 OK
                        </div>
                        <div className="truncate">
                          <span className="text-white/40">[14:02:12]</span>{' '}
                          <span className="text-[#C3E88D]">SHIELD</span> L7
                          DDoS active · 0.0% loss
                        </div>
                        <div className="truncate">
                          <span className="text-white/40">[14:02:13]</span>{' '}
                          <span className="text-[#5EEAD4]">DONE</span>{' '}
                          Listening :25565 (1.42s)
                        </div>
                      </div>
                    </div>

                    {/* Bottom Middle: Clean Network Throughput Bar Chart */}
                    <div className="w-full min-w-0 relative rounded-[18px] sm:rounded-[20px] overflow-hidden bg-[#F2F3F8] border border-white/75 p-3.5 text-left shadow-lg flex flex-col justify-between gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-[11px] font-bold text-[#171822] truncate">
                            Network Throughput
                          </div>
                          <div className="text-[9.5px] font-medium text-[#6C6E7E]">
                            10 Gbps Unmetered
                          </div>
                        </div>
                        <div className="w-7 h-7 rounded-lg bg-[#9553FF]/12 text-[#863BFF] flex items-center justify-center shrink-0">
                          <BarChart3 className="w-3.5 h-3.5" />
                        </div>
                      </div>

                      <div className="h-[52px] w-full flex items-end gap-1.5 pt-1">
                        {throughputBars.map((bar, idx) => (
                          <div
                            key={idx}
                            className="flex-1 h-full flex items-end"
                          >
                            <div
                              className={`w-full rounded-t-[5px] ${
                                bar.accent
                                  ? 'bg-[#863BFF]'
                                  : 'bg-[#9553FF]/45'
                              }`}
                              style={{ height: bar.height }}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Wide Tile on Desktop / Hero Top Tile on Mobile: Dark Control Panel Laptop */}
                  <div className="w-full min-w-0 sm:col-span-2 md:col-span-5 order-1 md:order-3 relative min-h-[195px] sm:min-h-[232px] lg:mb-5 rounded-[18px] sm:rounded-[20px] overflow-hidden bg-[#14151B] text-left shadow-xl ring-1 ring-white/20">
                    <Image
                      src="/assets/aistudio/right_671ee6f7.jpg"
                      alt="Dark laptop showing Legacy Cloud live analytics and server control panel"
                      fill
                      referrerPolicy="no-referrer"
                      sizes="(max-width: 768px) 100vw, 480px"
                      className="object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* PART 2: LATEST WORK (Light Canvas Case Study Carousel) */}
        <section
          id="latest-work"
          className="relative z-10 w-full max-w-full overflow-hidden pt-2 pb-10 sm:pb-12 text-[#141414]"
        >
          <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8">
            {/* Header Row */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-6">
              <div className="min-w-0">
                <span className="inline-block rounded-full bg-[#9553FF] text-white text-xs font-medium px-5 py-1.5 mb-3.5 sm:mb-4 shadow-sm">
                  Real Stories
                </span>
                <h2 className="font-display font-bold uppercase tracking-tight leading-[1.1] text-2xl sm:text-3xl lg:text-[34px] text-[#141414] text-balance break-words">
                  SEE OUR SERVERS
                  <br />
                  CRUSHING IT IN
                  <br />
                  THE REAL WORLD
                </h2>
              </div>

              {/* Carousel Navigation Arrows */}
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous case study"
                  className="w-11 h-11 rounded-full border border-black/15 hover:border-[#141414] text-[#5A5A66] hover:text-[#141414] flex items-center justify-center transition-all duration-300 ease-in-out hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next case study"
                  className="w-11 h-11 rounded-full border border-[#9553FF] text-[#9553FF] hover:bg-[#9553FF] hover:text-white flex items-center justify-center transition-all duration-300 ease-in-out hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Active Case Study Slide */}
            <div className="mt-8 sm:mt-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-9 items-center"
                >
                  {/* Left Visual + Pagination Dots */}
                  <div className="lg:col-span-5 w-full min-w-0">
                    <div className="relative aspect-[4/2.9] w-full rounded-[22px] sm:rounded-[24px] overflow-hidden bg-white shadow-md border border-black/[0.06]">
                      <Image
                        src={current.image}
                        alt={current.imageAlt}
                        fill
                        referrerPolicy="no-referrer"
                        sizes="(max-width: 1024px) 100vw, 460px"
                        className="object-cover"
                      />
                    </div>

                    {/* Interactive Pagination Dots */}
                    <div className="mt-4 flex items-center justify-center gap-2">
                      {caseStudies.map((study, idx) => (
                        <button
                          key={study.id}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          aria-label={`View ${study.title} case study`}
                          className={`h-2 rounded-full transition-all duration-300 ease-in-out cursor-pointer ${
                            idx === activeIndex
                              ? 'w-7 bg-[#9553FF]'
                              : 'w-2 bg-black/20 hover:bg-black/35'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Middle Case Story Description */}
                  <div className="lg:col-span-4 flex flex-col items-start min-w-0">
                    <h3 className="font-display font-bold text-2xl sm:text-[26px] text-[#9553FF]">
                      {current.title}
                    </h3>
                    <p className="mt-2.5 sm:mt-3 text-[13px] leading-[1.7] text-[#45454F]">
                      {current.summary}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectCaseStudy(current)}
                      className="mt-5 sm:mt-6 inline-flex items-center gap-2 rounded-full bg-[#9553FF] hover:bg-[#823AF5] text-white font-semibold text-xs px-5 py-2.5 shadow-md transition-all duration-300 ease-in-out hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap cursor-pointer"
                    >
                      <span>Check out the setup</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Right Vertical Verified Outcome Metrics — clean mobile horizontal cards -> exact desktop right-aligned stack */}
                  <div className="lg:col-span-3 grid grid-cols-1 gap-3 lg:gap-6 lg:justify-items-end w-full min-w-0">
                    {current.metrics.map((metric) => (
                      <div
                        key={metric.value}
                        className="w-full max-w-full lg:w-auto flex items-center justify-between gap-3 sm:gap-4 rounded-2xl bg-white/80 border border-black/[0.06] px-4 py-3.5 shadow-xs lg:block lg:bg-transparent lg:border-0 lg:p-0 lg:shadow-none lg:text-right lg:max-w-[215px] transition-all duration-300 ease-in-out"
                      >
                        <div className="min-w-0 flex-1 text-xs lg:text-[11px] leading-snug text-[#5C5C68] lg:text-[#737380] break-words">
                          {metric.label}
                        </div>
                        <div className="lg:mt-1 font-display font-extrabold text-xl sm:text-3xl lg:text-4xl tracking-tight text-[#141414] tabular-nums shrink-0">
                          {metric.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>
      </div>

      {/* Custom Inline SVG Bottom Sweeping S-Curve Divider transitioning cleanly into Testimonials */}
      <LightBandBottomWave />
    </div>
  );
}
