'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import collaborateWoman from '@/src/assets/images/collaborate_woman_laptop_1797115315964.jpg';
import { CollaborateOrganicBackdrop } from './OrganicShapes';

const benefits = [
  {
    title: '99.99% Uptime SLA',
    description: 'Redundant Tier-III data centers and multi-homed networks built for continuous availability',
  },
  {
    title: 'Enterprise DDoS Protection',
    description:
      'Always-on multi-terabit L3/L4/L7 mitigation shielding your game servers, bots, and apps 24/7',
  },
  {
    title: 'Instant Deployment & Support',
    description:
      'Launch VPS, VDS, Minecraft, Lavalink, web hosting, and domains in seconds backed by real engineers',
  },
];

export default function WhyCollaborateSection() {
  return (
    <section
      id="collaborate"
      className="relative w-full max-w-full overflow-hidden py-6 sm:py-10 md:py-16"
    >
      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-full drop-shadow-[0_28px_64px_rgba(0,0,0,0.45)]"
        >
          {/* Mobile/Tablet Custom Inline SVG Stepped Silhouette (zero CSS box fallback!) */}
          <div className="lg:hidden absolute inset-0 z-0">
            <CollaborateOrganicBackdrop variant="mobile" />
          </div>

          {/* Desktop Custom Inline SVG Stepped Silhouette */}
          <div className="hidden lg:block absolute inset-0 z-0">
            <CollaborateOrganicBackdrop variant="desktop" />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Content + Frosted Light Benefit Card — cleared below top-right SVG step on phones/tablets */}
            <div className="lg:col-span-7 px-5 pb-6 pt-20 sm:px-8 sm:pb-8 sm:pt-22 lg:p-12 flex flex-col justify-center min-w-0">
              <h2 className="font-display font-bold uppercase tracking-tight leading-[1.1] text-2xl sm:text-3xl lg:text-[34px] text-white break-words">
                WHY HOST WITH
                <br />
                LEGACY CLOUD?
              </h2>

              <p className="mt-3.5 sm:mt-4 text-[13px] sm:text-sm leading-relaxed text-white/92 max-w-[520px]">
                Hosting with Legacy Cloud guarantees raw NVMe performance,
                ironclad reliability, and effortless scaling for every project.
                From high-frequency VPS and VDS nodes to dedicated AI servers,
                Minecraft worlds, Lavalink bots, web hosting, and domains, our
                infrastructure is built to keep you online.
              </p>

              {/* Floating Frosted White Glassmorphic Benefit Card */}
              <div className="mt-6 sm:mt-7 w-full max-w-[540px] rounded-[20px] sm:rounded-[24px] bg-white/92 backdrop-blur-xl border border-white/75 p-4 sm:p-6 md:p-7 text-[#141414] shadow-[0_20px_48px_rgba(24,12,48,0.18)] space-y-4 sm:space-y-5 transition-all duration-300 ease-in-out hover:-translate-y-0.5">
                {benefits.map((item) => (
                  <div key={item.title} className="flex items-start gap-3 sm:gap-3.5">
                    <span className="w-7 h-7 rounded-full bg-[#F3DEC8] text-[#141414] flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                      <Check className="w-4 h-4 stroke-[2.5]" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display font-bold text-[13.5px] sm:text-sm text-[#141414]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#555562] mt-0.5 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Studio Portrait Column — organically feathered into the curved SVG backdrop on mobile AND desktop */}
            <div className="lg:col-span-5 relative aspect-[4/4.1] sm:aspect-[16/11] lg:aspect-auto lg:min-h-[500px] lg:mt-[76px] overflow-hidden rounded-b-[30px] lg:rounded-bl-none lg:rounded-tr-[40px] lg:rounded-br-[40px]">
              {/* Mobile top-edge feather mask */}
              <div
                className="lg:hidden relative w-full h-full"
                style={{
                  WebkitMaskImage:
                    'linear-gradient(to bottom, transparent 0%, #000 18%, #000 100%)',
                  maskImage:
                    'linear-gradient(to bottom, transparent 0%, #000 18%, #000 100%)',
                }}
              >
                <Image
                  src={collaborateWoman}
                  alt="Legacy Cloud hosting specialist reviewing server telemetry on a laptop"
                  fill
                  referrerPolicy="no-referrer"
                  sizes="100vw"
                  className="object-cover object-top"
                />
              </div>

              {/* Desktop left-edge feather mask */}
              <div
                className="hidden lg:block relative w-full h-full"
                style={{
                  WebkitMaskImage:
                    'linear-gradient(to right, transparent 0%, #000 18%, #000 100%)',
                  maskImage:
                    'linear-gradient(to right, transparent 0%, #000 18%, #000 100%)',
                }}
              >
                <Image
                  src={collaborateWoman}
                  alt="Legacy Cloud hosting specialist reviewing server telemetry on a laptop"
                  fill
                  referrerPolicy="no-referrer"
                  sizes="480px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
