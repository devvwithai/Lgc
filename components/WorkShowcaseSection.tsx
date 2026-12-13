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
      'Migrating to Legacy Cloud transformed the multiplayer experience for CraftRealms. Dedicated high-clock Ryzen nodes, automatic L7 DDoS filtering, and multi-region proxies eliminated lag spikes during 1,200+ concurrent player events while keeping server uptime rock solid.',
    challenge:
      'Frequent volumetric DDoS floods and overcrowded shared game hosts caused severe TPS drops during weekend events.',
    solution:
      'Deployed bare-metal Game Server nodes with NVMe RAID-10 storage, automated off-site backups, and anycast DDoS scrubbing.',
    image: eshopxBags,
    imageAlt: 'CraftRealms Network high-availability hosting showcase',
    metrics: [
      { label: 'Verified network uptime across launches', value: '99.99%' },
      { label: 'Lower average player ping globally', value: '-58%' },
      {
        label:
          'Automated L3/L4/L7 DDoS mitigation capacity shielding every game node.',
        value: '2.4 Tbps',
      },
    ],
    stack: ['Game Servers', 'Minecraft Proxy Mesh', 'L7 DDoS Shield', 'NVMe RAID-10'],
  },
  {
    id: 'pulsebot',
    title: 'PulseBot Audio',
    industry: 'Discord Bot & Lavalink Hosting',
    summary:
      'Legacy Cloud partnered with PulseBot to power over 40,000 Discord communities and dedicated Lavalink music relays across multi-region VPS and VDS clusters. Zero-downtime restarts and 10 Gbps uplinks delivered uninterrupted audio streaming at scale.',
    challenge:
      'Rate-limited shared bot hosts caused frequent audio stutters, shard disconnects, and slow deployment cycles.',
    solution:
      'Provisioned isolated KVM VPS and Bot Hosting nodes paired with dedicated Lavalink servers and custom anycast domains.',
    image: portfolioLaptop,
    imageAlt: 'PulseBot Audio live server monitoring dashboard on laptop',
    metrics: [
      { label: 'Continuous 24/7 bot & Lavalink uptime', value: '99.98%' },
      { label: 'Faster shard boot & API response', value: '+70%' },
      {
        label:
          'Average instant provisioning time when spinning up new regional nodes.',
        value: '45s',
      },
    ],
    stack: ['Bot Hosting', 'Lavalink Nodes', 'KVM VPS / VDS', 'Anycast Domains'],
  },
  {
    id: 'novaai',
    title: 'NovaAI Labs',
    industry: 'Dedicated & GPU AI Server Infrastructure',
    summary:
      'NovaAI deployed single-tenant Dedicated Servers, GPU-accelerated AI servers, and managed Web Hosting on Legacy Cloud to speed up model inference and serve enterprise dashboards globally with isolated private networking and custom domain SSL.',
    challenge:
      'Unpredictable hyperscale cloud egress bills and noisy virtualized GPUs throttled production AI inference workloads.',
    solution:
      'Delivered dedicated bare-metal AI servers with unmetered 10 Gbps ports, Gen4 NVMe storage, and automated domain DNS.',
    image: teamOffice,
    imageAlt: 'NovaAI Labs infrastructure monitoring workspace',
    metrics: [
      { label: 'Faster dedicated AI model throughput', value: '3.2x' },
      { label: 'Lower monthly compute overhead', value: '-42%' },
      {
        label:
          'Dedicated unmetered network uplink speed per bare-metal server.',
        value: '10 Gbps',
      },
    ],
    stack: ['Dedicated Servers', 'GPU AI Servers', 'Web Hosting', 'Enterprise DDoS'],
  },
];

interface WorkShowcaseSectionProps {
  onSelectCaseStudy: (study: CaseStudy) => void;
}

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
              className="relative w-full max-w-full p-5 sm:p-8 lg:p-11 pb-24 sm:pb-24 lg:pb-14 drop-shadow-[0_24px_48px_rgba(20,16,32,0.22)]"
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
                  Our Infrastructure
                </span>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-10 items-start">
                  <div className="lg:col-span-5 min-w-0">
                    <h2 className="font-display font-bold uppercase tracking-tight leading-[1.1] text-2xl sm:text-3xl lg:text-[32px] text-white text-balance break-words">
                      POWERING SERVERS
                      <br />
                      THAT WE&apos;RE PROUDLY
                      <br />
                      RUNNING FOR YOU.
                    </h2>
                  </div>
                  <div className="lg:col-span-7">
                    <p className="text-xs sm:text-sm leading-relaxed text-white/92">
                      Explore the backbone behind Legacy Cloud—engineered across
                      global edge locations with enterprise NVMe arrays,
                      multi-terabit DDoS scrubbing, and intuitive control
                      panels. Whether you&apos;re deploying a VDS cluster, a
                      Minecraft network, Lavalink audio relays, AI servers, web
                      hosting, or custom domains, every node is tuned for
                      unmatched stability and raw speed.
                    </p>
                  </div>
                </div>

                {/* Responsive Bento Collage: full-width stacked on narrow phones -> 2-col on sm -> 3-col desktop bento */}
                <div className="mt-7 sm:mt-9 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-3 sm:gap-4 items-stretch w-full max-w-full">
                  {/* Left Tile on Desktop / Bottom Wide on Mobile: Operations Studio Desk */}
                  <button
                    type="button"
                    onClick={() => onSelectCaseStudy(caseStudies[2])}
                    className="group w-full min-w-0 sm:col-span-2 md:col-span-3 order-3 md:order-1 relative min-h-[155px] sm:min-h-[195px] md:min-h-[215px] rounded-[18px] sm:rounded-[20px] overflow-hidden bg-[#18181D] text-left cursor-pointer shadow-lg ring-1 ring-white/15 transition-all duration-300 ease-in-out"
                    aria-label="Inspect NovaAI Labs dedicated server deployment"
                  >
                    <Image
                      src={teamOffice}
                      alt="Legacy Cloud operations desk monitoring dedicated servers"
                      fill
                      referrerPolicy="no-referrer"
                      sizes="(max-width: 768px) 100vw, 280px"
                      className="object-cover object-left transition-transform duration-500 ease-in-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300 ease-in-out" />
                  </button>

                  {/* Middle Stacked Column on Desktop / Clean Stack on Narrow Phones -> Pair on sm */}
                  <div className="w-full min-w-0 sm:col-span-2 md:col-span-4 order-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-3 sm:gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectCaseStudy(caseStudies[1])}
                      className="group w-full min-w-0 relative min-h-[118px] rounded-[18px] sm:rounded-[20px] overflow-hidden bg-[#14151C] border border-white/15 p-3.5 sm:p-4 text-left shadow-lg cursor-pointer hover:border-[#9553FF]/70 transition-all duration-300 ease-in-out"
                      aria-label="Inspect PulseBot Audio VPS and Lavalink deployment"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#FF5F56]" />
                          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#FFBD2E]" />
                          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#27C93F]" />
                        </div>
                        <Terminal className="w-3.5 h-3.5 text-white/40 shrink-0" />
                      </div>
                      <div className="font-mono text-[10px] leading-relaxed text-white/75 space-y-0.5 select-none overflow-hidden">
                        <div className="truncate">
                          <span className="text-[#C792EA]">export async</span>{' '}
                          <span className="text-[#82AAFF]">deployNode</span>()
                        </div>
                        <div className="pl-2 truncate">
                          <span className="text-[#89DDFF]">const</span> shield ={' '}
                          <span className="text-[#C3E88D]">&quot;ddos-l7&quot;</span>;
                        </div>
                        <div className="pl-2 truncate">
                          <span className="text-[#C792EA]">return</span>{' '}
                          <span className="text-[#FFCB6B]">boot</span>(shield);
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectCaseStudy(caseStudies[0])}
                      className="group w-full min-w-0 relative min-h-[112px] md:min-h-[104px] rounded-[18px] sm:rounded-[20px] overflow-hidden bg-[#EEF2FA] border border-white/70 p-3.5 sm:p-4 text-left shadow-lg cursor-pointer hover:bg-white transition-all duration-300 ease-in-out flex flex-col justify-between"
                      aria-label="Inspect CraftRealms Network uptime metrics"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] font-bold text-[#1B1D29] truncate">
                          Network Throughput
                        </span>
                        <BarChart3 className="w-3.5 h-3.5 text-[#863BFF] shrink-0" />
                      </div>
                      <div className="flex items-end gap-1 sm:gap-1.5 h-11 pt-1">
                        {[38, 52, 46, 68, 62, 84, 78, 96].map((h, i) => (
                          <span
                            key={i}
                            style={{ height: `${h}%` }}
                            className={`flex-1 rounded-t-sm transition-all duration-300 ease-in-out ${
                              i >= 5 ? 'bg-[#863BFF]' : 'bg-[#B99BFF]/60'
                            }`}
                          />
                        ))}
                      </div>
                    </button>
                  </div>

                  {/* Right Wide Tile on Desktop / Hero Top Tile on Mobile */}
                  <button
                    type="button"
                    onClick={() => onSelectCaseStudy(caseStudies[1])}
                    className="group w-full min-w-0 sm:col-span-2 md:col-span-5 order-1 md:order-3 relative min-h-[190px] sm:min-h-[225px] lg:mb-5 rounded-[18px] sm:rounded-[20px] overflow-hidden bg-[#18181D] text-left cursor-pointer shadow-xl ring-1 ring-white/20 transition-all duration-300 ease-in-out"
                    aria-label="Inspect Legacy Cloud control panel case study"
                  >
                    <Image
                      src={portfolioLaptop}
                      alt="Silver laptop displaying Legacy Cloud server control panel"
                      fill
                      referrerPolicy="no-referrer"
                      sizes="(max-width: 768px) 100vw, 480px"
                      className="object-cover object-center transition-transform duration-500 ease-in-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  </button>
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
                  Featured Deployments
                </span>
                <h2 className="font-display font-bold uppercase tracking-tight leading-[1.1] text-2xl sm:text-3xl lg:text-[34px] text-[#141414] text-balance break-words">
                  WITNESS THE SPEED
                  <br />
                  OF OUR HARDWARE AND
                  <br />
                  NETWORK IN ACTION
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
                      <span>View deployment specs</span>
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
