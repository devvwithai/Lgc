'use client';

import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Server,
  HardDrive,
  Gamepad2,
  Bot,
  CheckCircle2,
} from 'lucide-react';
import { ServicesOrganicBackdrop } from './OrganicShapes';

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const services: ServiceItem[] = [
  {
    id: 'vps-hosting',
    title: 'VPS HOSTING',
    description:
      'Snappy virtual servers with NVMe SSDs and full root access—awesome for VDS setups, web hosting, custom domains, side projects, and growing apps.',
    features: ['Fast NVMe Gen4 Drives', 'Ready In 60 Seconds', 'Free DDoS Protection'],
    icon: Server,
  },
  {
    id: 'dedicated-servers',
    title: 'DEDICATED SERVERS',
    description:
      'Get raw, uncompromised power with our bare-metal machines. Perfect for heavy workloads, large communities, and apps that need maximum performance and security.',
    features: [
      'Latest Gen AMD/Intel CPUs',
      '100% Dedicated Resources',
      'Full Root & IPMI Access',
    ],
    icon: HardDrive,
  },
  {
    id: 'game-servers',
    title: 'GAME SERVERS',
    description:
      'Low-latency, high-performance hosting for Minecraft, Rust, Valheim, and more. Keep your players happy with absolutely zero lag.',
    features: ['Instant Game Setup', 'Custom Game Panel', 'Mod & Plugin Support'],
    icon: Gamepad2,
  },
  {
    id: 'bot-hosting',
    title: 'BOT HOSTING',
    description:
      'Reliable 24/7 uptime for your Discord bots and Lavalink audio nodes. Keep your community running smoothly without any interruptions.',
    features: [
      'Node.js & Python Support',
      'Auto-Restart System',
      '99.9% Uptime Guarantee',
    ],
    icon: Bot,
  },
];

export default function ServicesSection() {

  return (
    <section
      id="services"
      className="relative w-full max-w-full overflow-hidden py-10 sm:py-14 md:py-20"
    >
      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-full"
        >
          {/* Top-Left Cream Tag nestled right inside the stepped SVG concave shoulder on BOTH mobile and desktop */}
          <div className="absolute top-1.5 sm:top-1 lg:top-0 left-1 sm:left-2 z-20">
            <span className="inline-block rounded-full bg-[#F3DEC8] text-[#141414] text-[11px] sm:text-xs font-semibold px-4 sm:px-7 py-1.5 sm:py-2 shadow-md">
              Our Services
            </span>
          </div>

          {/* Inner container where inline SVG stepped silhouette renders across ALL viewports */}
          <div className="relative pt-24 sm:pt-24 lg:pt-16 px-4 sm:px-8 lg:px-11 pb-6 sm:pb-8 lg:pb-0">
            {/* Mobile/Tablet Custom Inline SVG Stepped Silhouette (zero CSS box fallback!) */}
            <div className="lg:hidden absolute inset-0 z-0">
              <ServicesOrganicBackdrop variant="mobile" />
            </div>

            {/* Desktop Custom Inline SVG Stepped Silhouette (ends 88px above bottom so Card 1 overhangs while Cards 2-4 sit neatly inside!) */}
            <div className="hidden lg:block absolute inset-x-0 top-0 bottom-[88px] z-0">
              <ServicesOrganicBackdrop variant="desktop" />
            </div>

            {/* Top Two-Column Intro Row */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-10 items-start mb-7 sm:mb-9 lg:mb-10">
              <div className="lg:col-span-5 lg:pt-5 min-w-0">
                <h2 className="font-display font-bold uppercase tracking-tight leading-[1.08] text-2xl sm:text-3xl lg:text-4xl text-white break-words">
                  FAST, SIMPLE
                  <br />
                  HOSTING
                  <br />
                  BUILT FOR YOU
                </h2>
              </div>

              <div className="lg:col-span-7 flex flex-col items-start min-w-0">
                <p className="text-[13px] sm:text-sm leading-relaxed text-white/92 max-w-[540px]">
                  At <span className="font-bold text-white">LEGACY CLOUD</span>,
                  we keep hosting fast, simple, and headache-free with NVMe
                  storage and built-in DDoS protection on every plan. Beyond our
                  main lineup, we also run VDS servers, Minecraft networks,
                  Lavalink audio nodes, GPU AI servers, speedy web hosting, and
                  instant domains.{' '}
                  <span className="font-semibold text-white">
                    Pick your setup and go live in minutes:
                  </span>
                </p>

                <span className="group mt-4 sm:mt-5 inline-flex items-center gap-2 rounded-full bg-[#F3DEC8] hover:bg-[#FAF0E4] text-[#141414] font-semibold text-xs px-5 py-2.5 shadow-md transition-all duration-300 ease-in-out hover:scale-[1.02] whitespace-nowrap select-none">
                  <span>Get Started</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </div>

            {/* Staggered Asymmetric Dark Service Cards: Tall Hero Card 1 overhanging + 3 Compact Shorter Cards neatly inside purple box */}
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-row gap-3.5 sm:gap-4 lg:gap-4 items-start w-full max-w-full">
              {services.map((service, idx) => {
                const Icon = service.icon;
                const isHeroCard = idx === 0;

                if (isHeroCard) {
                  return (
                    <div
                      key={service.id}
                      className="w-full max-w-full sm:col-span-2 lg:w-[32.5%] lg:shrink-0 lg:min-h-[420px] flex flex-col justify-between rounded-[24px] sm:rounded-[26px] bg-[#16161B]/95 border border-white/[0.09] p-5 sm:p-7 text-white shadow-[0_18px_40px_rgba(0,0,0,0.34)]"
                    >
                      <div>
                        <div className="flex items-start gap-3.5">
                          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-white/[0.07] border border-white/10 flex items-center justify-center shrink-0">
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <h3 className="font-display font-bold uppercase text-sm sm:text-[15px] leading-snug tracking-wide text-white pt-0.5 min-w-0 flex-1 break-words">
                            {service.title}
                          </h3>
                        </div>

                        <p className="mt-4 text-xs sm:text-[13px] leading-relaxed text-white/68">
                          {service.description}
                        </p>

                        <div className="mt-6">
                          <div className="text-xs font-semibold text-white/90 mb-3">
                            Included With
                          </div>
                          <ul className="space-y-2.5">
                            {service.features.map((feat) => (
                              <li
                                key={feat}
                                className="flex items-center gap-2.5 text-xs text-white/82"
                              >
                                <CheckCircle2 className="w-4 h-4 text-[#F3DEC8] shrink-0" />
                                <span className="min-w-0 break-words">
                                  {feat}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-7 pt-1">
                        <span className="group inline-flex items-center gap-2 rounded-full bg-[#9553FF] text-white font-semibold text-xs px-5 py-2.5 whitespace-nowrap select-none">
                          <span>Get Started</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={service.id}
                    className="w-full max-w-full lg:flex-1 lg:min-h-[308px] flex flex-col justify-between rounded-[22px] sm:rounded-[24px] bg-[#16161B]/93 border border-white/[0.09] p-4 text-white shadow-[0_12px_28px_rgba(0,0,0,0.24)]"
                  >
                    <div>
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-xl bg-white/[0.07] border border-white/10 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-white/95" />
                        </div>
                        <h3 className="font-display font-bold uppercase text-[12px] sm:text-[12.5px] leading-tight tracking-wide text-white min-w-0 flex-1 break-words">
                          {service.title}
                        </h3>
                      </div>

                      <p className="mt-2.5 text-[11px] leading-[1.42] text-white/65">
                        {service.description}
                      </p>

                      <div className="mt-2.5 pt-2 border-t border-white/[0.06]">
                        <div className="text-[10.5px] font-semibold text-white/85 mb-1">
                          Included With
                        </div>
                        <ul className="space-y-1">
                          {service.features.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-center gap-1.5 text-[10.5px] leading-snug text-white/80"
                            >
                              <CheckCircle2 className="w-3 h-3 text-[#F3DEC8] shrink-0" />
                              <span className="min-w-0 break-words">
                                {feat}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-3">
                      <span className="group inline-flex items-center gap-1.5 rounded-full bg-[#9553FF] text-white font-semibold text-[11px] px-4 py-1.5 whitespace-nowrap select-none">
                        <span>Get Started</span>
                        <ArrowUpRight className="w-3 h-3 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
