'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Code2,
  Cloud,
  ShieldCheck,
  BrainCircuit,
  CheckCircle2,
} from 'lucide-react';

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
    id: 'custom-software',
    title: 'CUSTOM SOFTWARE DEVELOPMENT',
    shortTitle: 'CUSTOM SOFTWARE DEVELOPMENT',
    description:
      'Tailored software solutions designed to meet your specific business requirements, ensuring seamless integration and optimal performance.',
    features: ['Custom-built', 'Integration', 'Optimal Performance'],
    icon: Code2,
  },
  {
    id: 'cloud-computing',
    title: 'CLOUD COMPUTING SOLUTIONS',
    shortTitle: 'CLOUD COMPUTING SOLUTIONS',
    description:
      'Scalable multi-cloud architectures, zero-downtime migrations, and automated infrastructure designed for enterprise resilience.',
    features: ['Cloud-native Architecture', 'Auto-scaling', '99.99% Uptime SLA'],
    icon: Cloud,
  },
  {
    id: 'cyber-security',
    title: 'CYBER SECURITY SERVICE',
    shortTitle: 'CYBER SECURITY SERVICE',
    description:
      'Zero-trust defense frameworks, proactive threat intelligence, and automated compliance auditing to safeguard mission-critical assets.',
    features: ['Zero-Trust Security', '24/7 Threat Monitoring', 'SOC 2 Readiness'],
    icon: ShieldCheck,
  },
  {
    id: 'ai-ml',
    title: 'AI AND MACHINE LEARNING INTEGRATION',
    shortTitle: 'AI AND MACHINE LEARNING INTEGRATION',
    description:
      'Production-grade predictive analytics, intelligent workflow automation, and custom model pipelines seamlessly embedded into your stack.',
    features: ['Predictive Analytics', 'Process Automation', 'Custom Pipelines'],
    icon: BrainCircuit,
  },
];

export default function ServicesSection({ onOpenModal }: ServicesSectionProps) {
  const [activeId, setActiveId] = useState<string>('custom-software');

  return (
    <section id="services" className="relative py-12 md:py-20">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        {/* Top-Left Cream Tag sitting flush above the gradient container */}
        <div className="mb-4 pl-2">
          <span className="inline-block rounded-full bg-[#F3DEC8] text-[#141414] text-xs font-semibold px-6 py-2 shadow-sm">
            Our Services
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          {/* Organic Multi-Stop Purple-to-Peach Gradient Backdrop */}
          <div
            className="rounded-[34px] p-6 sm:p-9 lg:p-11 pb-10 lg:pb-12 relative overflow-visible"
            style={{
              background:
                'linear-gradient(125deg, #863BFF 0%, #9E5BFF 38%, #CBA5F2 72%, #F3DEC8 100%)',
            }}
          >
            {/* Subtle ambient lavender curve accent inside backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[34px] overflow-hidden"
            >
              <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/15 blur-3xl" />
              <div className="absolute -bottom-24 left-1/3 w-80 h-80 rounded-full bg-[#6826E6]/25 blur-3xl" />
            </div>

            {/* Top Two-Column Intro Row */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start mb-10">
              <div className="lg:col-span-5">
                <h2 className="font-display font-bold uppercase tracking-tight leading-[1.08] text-3xl sm:text-4xl text-white">
                  WE OFFER
                  <br />
                  LEADING
                  <br />
                  SOLUTIONS IN
                </h2>
              </div>

              <div className="lg:col-span-7 flex flex-col items-start">
                <p className="text-sm leading-relaxed text-white/90 max-w-[540px]">
                  At <span className="font-bold text-white">INNOTEC</span> we
                  specialize in delivering tailored software solutions,
                  providing customization and personalization to meet the
                  diverse needs of businesses. Our offerings ensure seamless
                  integration, optimal performance, and a personalized approach
                  that aligns with your specific requirements.{' '}
                  <span className="font-semibold text-white">
                    Here&apos;s what we offer for you
                  </span>
                </p>

                <button
                  type="button"
                  onClick={() => onOpenModal('Service Discovery')}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#F3DEC8] hover:bg-[#FAF0E4] text-[#141414] font-semibold text-xs px-5 py-2.5 shadow-md transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap cursor-pointer"
                >
                  <span>Get Started</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* 4 Interactive Dark Service Cards Grid */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:flex lg:flex-row gap-4 lg:gap-5 items-start">
              {services.map((service) => {
                const Icon = service.icon;
                const isExpanded = activeId === service.id;

                if (isExpanded) {
                  return (
                    <motion.div
                      key={service.id}
                      layout
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="md:col-span-2 lg:w-[34%] lg:shrink-0 rounded-[26px] bg-[#16161A] border border-white/10 p-6 sm:p-7 text-white shadow-[0_24px_56px_rgba(0,0,0,0.45)] lg:-mb-20"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="w-11 h-11 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="font-display font-bold uppercase text-sm sm:text-[15px] leading-snug tracking-wide text-white pt-0.5">
                          {service.title}
                        </h3>
                      </div>

                      <p className="mt-4 text-xs sm:text-[13px] leading-relaxed text-white/65">
                        {service.description}
                      </p>

                      <div className="mt-6">
                        <div className="text-xs font-semibold text-white/90 mb-3">
                          Including With
                        </div>
                        <ul className="space-y-2.5">
                          {service.features.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-center gap-2.5 text-xs text-white/80"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#F3DEC8] shrink-0" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-7">
                        <button
                          type="button"
                          onClick={() => onOpenModal(service.title)}
                          className="inline-flex items-center gap-2 rounded-full bg-[#9553FF] hover:bg-[#A66BFF] text-white font-semibold text-xs px-5 py-2.5 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap cursor-pointer"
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
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="lg:flex-1 rounded-[26px] bg-[#16161A]/95 hover:bg-[#1C1C22] border border-white/10 p-6 min-h-[272px] flex flex-col items-center justify-between text-center text-white shadow-xl transition-colors cursor-pointer group"
                  >
                    <div className="w-14 h-14 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center group-hover:border-[#9553FF]/60 group-hover:bg-[#9553FF]/15 transition-colors">
                      <Icon className="w-6 h-6 text-white/90" />
                    </div>

                    <h3 className="font-display font-bold uppercase text-xs sm:text-[13px] leading-snug tracking-wide text-white/90 my-5 max-w-[160px]">
                      {service.shortTitle}
                    </h3>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenModal(service.title);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#9553FF] hover:bg-[#A66BFF] text-white font-semibold text-xs px-4 py-2 transition-all duration-200 whitespace-nowrap cursor-pointer"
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
