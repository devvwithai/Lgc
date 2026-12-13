'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import collaborateWoman from '@/src/assets/images/collaborate_woman_laptop_1797115315964.jpg';
import { CollaborateOrganicBackdrop } from './OrganicShapes';

const benefits = [
  {
    title: 'Innovative Solutions',
    description: 'Innovative solutions, leveraging the latest technologies',
  },
  {
    title: 'Expert Team',
    description:
      'Highly skilled and experienced team ensures that every project is executed with precision',
  },
  {
    title: 'Tailored Approach',
    description:
      'Personalized approach to every client, providing customized software solutions',
  },
];

export default function WhyCollaborateSection() {
  return (
    <section id="collaborate" className="relative py-6 sm:py-10 md:py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative drop-shadow-[0_28px_64px_rgba(0,0,0,0.45)]"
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
            {/* Left Content + Frosted Light Benefit Card */}
            <div className="lg:col-span-7 p-5 sm:p-8 lg:p-12 pt-7 sm:pt-9 flex flex-col justify-center">
              <h2 className="font-display font-bold uppercase tracking-tight leading-[1.1] text-2xl sm:text-3xl lg:text-[34px] text-white max-w-[260px] sm:max-w-none">
                WHY COLLABORATE
                <br />
                WITH INNOTEC?
              </h2>

              <p className="mt-3.5 sm:mt-4 text-[13px] sm:text-sm leading-relaxed text-white/92 max-w-[520px]">
                Collaborating with Innotec guarantees a transformative
                experience for your business. Our team of seasoned experts
                brings a wealth of experience to the table. With a proven track
                record of delivering cutting-edge software solutions and a
                commitment to excellence.
              </p>

              {/* Floating Frosted White Glassmorphic Benefit Card */}
              <div className="mt-6 sm:mt-7 rounded-[20px] sm:rounded-[24px] bg-white/92 backdrop-blur-xl border border-white/75 p-4 sm:p-6 md:p-7 text-[#141414] shadow-[0_20px_48px_rgba(24,12,48,0.18)] max-w-[540px] space-y-4 sm:space-y-5">
                {benefits.map((item) => (
                  <div key={item.title} className="flex items-start gap-3 sm:gap-3.5">
                    <span className="w-7 h-7 rounded-full bg-[#F3DEC8] text-[#141414] flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                      <Check className="w-4 h-4 stroke-[2.5]" />
                    </span>
                    <div>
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
            <div className="lg:col-span-5 relative aspect-[4/4.1] sm:aspect-[16/11] lg:aspect-auto lg:min-h-[500px] lg:mt-[76px] overflow-hidden rounded-b-[28px] lg:rounded-bl-none lg:rounded-tr-[42px] lg:rounded-br-[42px]">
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
                  alt="Innotec solution consultant reviewing architecture on a laptop"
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
                  alt="Innotec solution consultant reviewing architecture on a laptop"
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
