'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { CollaborateOrganicBackdrop } from './OrganicShapes';

const benefits = [
  {
    title: '99.99% Uptime',
    description:
      'Our nodes stay rock-solid so your SMP, bots, and sites never randomly go down in the middle of a game night.',
  },
  {
    title: 'Free DDoS Protection',
    description:
      'If someone tries to hit your server offline, our shield blocks it automatically before your players even feel a ping spike.',
  },
  {
    title: 'Online in Seconds',
    description:
      "From VPS and Minecraft to bots and domains, you're live in under a minute—with real humans around 24/7 if you need help.",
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
          className="relative w-full max-w-full drop-shadow-[0_20px_44px_rgba(0,0,0,0.28)]"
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
            <div className="lg:col-span-7 px-5 pb-4 pt-20 sm:px-8 sm:pb-6 sm:pt-22 lg:p-12 flex flex-col justify-center min-w-0">
              <h2 className="font-display font-bold uppercase tracking-tight leading-[1.1] text-2xl sm:text-3xl lg:text-[34px] text-white break-words">
                WHY GAMERS &amp; DEVS
                <br />
                PICK LEGACY CLOUD?
              </h2>

              <p className="mt-3.5 sm:mt-4 text-[13px] sm:text-sm leading-relaxed text-white/92 max-w-[520px]">
                Nobody wants to waste their weekend fighting lag spikes or
                waiting forever for support. Whether you&apos;re spinning up a
                modded Minecraft SMP, running a VPS or VDS, hosting Discord bots
                on Lavalink, testing AI servers, or setting up web hosting—we
                keep it fast, simple, and headache-free.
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

            {/* Right Transparent Minecraft Iron Golem Cutout — seamlessly anchored to bottom edge over purple/peach gradient */}
            <div className="lg:col-span-5 relative flex items-end justify-center lg:justify-end pt-4 px-4 sm:px-6 lg:px-4 lg:pt-8 lg:mt-[76px] overflow-hidden rounded-b-[30px] lg:rounded-bl-none lg:rounded-tr-[40px] lg:rounded-br-[40px]">
              <div className="relative w-full max-w-[270px] sm:max-w-[320px] lg:max-w-[410px] h-[270px] sm:h-[330px] lg:h-[445px]">
                <Image
                  src="/assets/aistudio/backgroundremove_vleclub_5a70a5ae.png"
                  alt="Minecraft Iron Golem holding a red poppy flower"
                  fill
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 640px) 270px, (max-width: 1024px) 320px, 410px"
                  className="object-contain object-bottom drop-shadow-[0_18px_28px_rgba(24,10,54,0.28)]"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
