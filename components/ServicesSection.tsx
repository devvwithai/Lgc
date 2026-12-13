'use client';

import React, { useState } from 'react';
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

interface ServicesSectionProps {
  onOpenModal: (topic?: string) => void;
}

interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  features: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const services: ServiceItem[] = [
  {
    id: 'vps-hosting',
    title: 'VPS HOSTING',
    shortTitle: 'VPS HOSTING',
    description:
      'High-frequency virtual private servers powered by NVMe SSDs and full root access—ideal for VDS workloads, web hosting, custom domains, and scalable applications.',
    features: ['NVMe Gen4 Storage', 'Instant Deployment', 'Always-On DDoS Protection'],
    icon: Server,
  },
  {
    id: 'dedicated-servers',
    title: 'DEDICATED SERVERS',
    shortTitle: 'DEDICATED SERVERS',
    description:
      'Single-tenant bare-metal hardware built for heavy workloads, GPU AI servers, high-traffic web hosting, and enterprise clusters with zero noisy neighbors.',
    features: ['Bare-Metal Performance', 'Full IPMI & Root Access', '99.99% Uptime SLA'],
    icon: HardDrive,
  },
  {
    id: 'game-servers',
    title: 'GAME SERVERS',
    shortTitle: 'GAME SERVERS',
    description:
      'Ultra-low-latency game hosting optimized for Minecraft networks, FiveM, Rust, and modded communities with automated backups and L7 DDoS protection.',
    features: ['Minecraft & Modpack Ready', 'Global Low-Ping Routing', 'One-Click Plugin Installer'],
    icon: Gamepad2,
  },
  {
    id: 'bot-hosting',
    title: 'BOT HOSTING',
    shortTitle: 'BOT HOSTING',
    description:
      'Always-online hosting for Discord bots, Telegram automation, and dedicated Lavalink audio nodes with zero-downtime restarts and custom domain support.',
    features: ['24/7 Lavalink & Bot Nodes', 'Node.js, Python & Java', 'Auto-Restart & Live Console'],
    icon: Bot,
  },
];

export default function ServicesSection({ onOpenModal }: ServicesSectionProps) {
  const [activeId, setActiveId] = useState<string>('vps-hosting');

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

            {/* Desktop Custom Inline SVG Stepped Silhouette (ends 82px above bottom for authentic card overhang!) */}
            <div className="hidden lg:block absolute inset-x-0 top-0 bottom-[82px] z-0">
              <ServicesOrganicBackdrop variant="desktop" />
            </div>

            {/* Top Two-Column Intro Row */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-10 items-start mb-7 sm:mb-9 lg:mb-10">
              <div className="lg:col-span-5 lg:pt-5 min-w-0">
                <h2 className="font-display font-bold uppercase tracking-tight leading-[1.08] text-2xl sm:text-3xl lg:text-4xl text-white break-words">
                  HIGH-SPEED
                  <br />
                  HOSTING
                  <br />
                  SOLUTIONS IN
                </h2>
              </div>

              <div className="lg:col-span-7 flex flex-col items-start min-w-0">
                <p className="text-[13px] sm:text-sm leading-relaxed text-white/92 max-w-[540px]">
                  At <span className="font-bold text-white">LEGACY CLOUD</span>{' '}
                  we engineer ultra-reliable hosting powered by NVMe storage,
                  high-clock CPUs, and enterprise DDoS protection. Beyond our
                  core plans, we also power VDS instances, Minecraft networks,
                  Lavalink audio nodes, GPU AI servers, high-speed web hosting,
                  and instant domains.{' '}
                  <span className="font-semibold text-white">
                    Here&apos;s what we host for you
                  </span>
                </p>

                <button
                  type="button"
                  onClick={() => onOpenModal('Hosting Plan Consultation')}
                  className="mt-4 sm:mt-5 inline-flex items-center gap-2 rounded-full bg-[#F3DEC8] hover:bg-[#FAF0E4] text-[#141414] font-semibold text-xs px-5 py-2.5 shadow-md transition-all duration-300 ease-in-out hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap cursor-pointer"
                >
                  <span>Get Started</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* 4 Interactive Frosted Dark Service Cards — responsive mobile-first stack + desktop 4-column overhang */}
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-row gap-3.5 sm:gap-4 lg:gap-5 items-start w-full max-w-full">
              {services.map((service) => {
                const Icon = service.icon;
                const isExpanded = activeId === service.id;

                if (isExpanded) {
                  return (
                    <motion.div
                      key={service.id}
                      layout
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full max-w-full sm:col-span-2 lg:w-[34%] lg:shrink-0 rounded-[24px] sm:rounded-[26px] bg-[#16161B]/95 backdrop-blur-xl border border-white/[0.09] p-5 sm:p-7 text-white shadow-[0_24px_56px_rgba(0,0,0,0.48)] transition-all duration-300 ease-in-out"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-white/[0.07] border border-white/10 flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="font-display font-bold uppercase text-sm sm:text-[15px] leading-snug tracking-wide text-white pt-0.5 min-w-0 flex-1 break-words">
                          {service.title}
                        </h3>
                      </div>

                      <p className="mt-3.5 sm:mt-4 text-xs sm:text-[13px] leading-relaxed text-white/68">
                        {service.description}
                      </p>

                      <div className="mt-5 sm:mt-6">
                        <div className="text-xs font-semibold text-white/90 mb-2.5 sm:mb-3">
                          Included With
                        </div>
                        <ul className="space-y-2 sm:space-y-2.5">
                          {service.features.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-center gap-2.5 text-xs text-white/82"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#F3DEC8] shrink-0" />
                              <span className="min-w-0 break-words">{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 sm:mt-7">
                        <button
                          type="button"
                          onClick={() => onOpenModal(service.title)}
                          className="inline-flex items-center gap-2 rounded-full bg-[#9553FF] hover:bg-[#A66BFF] text-white font-semibold text-xs px-5 py-2.5 transition-all duration-300 ease-in-out hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap cursor-pointer"
                        >
                          <span>Get Started</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  );
                }

                return (
                  <motion.div
                    key={service.id}
                    layout
                    onClick={() => setActiveId(service.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveId(service.id);
                      }
                    }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full max-w-full lg:flex-1 rounded-[22px] sm:rounded-[26px] bg-[#16161B]/92 backdrop-blur-xl hover:bg-[#1E1E25] border border-white/[0.09] p-5 sm:p-6 min-h-0 sm:min-h-[200px] lg:min-h-[282px] flex flex-col items-center justify-between gap-4 sm:gap-0 text-center text-white shadow-[0_16px_36px_rgba(0,0,0,0.34)] transition-all duration-300 ease-in-out cursor-pointer group"
                  >
                    <div className="flex flex-col items-center gap-3 sm:gap-0 w-full min-w-0">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0 group-hover:border-[#9553FF]/60 group-hover:bg-[#9553FF]/15 transition-all duration-300 ease-in-out">
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white/95" />
                      </div>

                      <h3 className="font-display font-bold uppercase text-xs sm:text-[13px] leading-snug tracking-wide text-white/95 sm:my-4 lg:my-5 max-w-[200px] break-words">
                        {service.shortTitle}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenModal(service.title);
                      }}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#9553FF] hover:bg-[#A66BFF] text-white font-semibold text-xs px-5 sm:px-4 py-2.5 sm:py-2 transition-all duration-300 ease-in-out hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Get Started</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
