'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import collaborateWoman from '@/src/assets/images/collaborate_woman_laptop_1797115315964.jpg';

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
    <section id="collaborate" className="relative py-8 md:py-16">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-[34px] overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.45)]"
          style={{
            background:
              'linear-gradient(120deg, #863BFF 0%, #9E5BFF 38%, #CBA6EE 72%, #F1D9C9 100%)',
          }}
        >
          {/* Subtle Top-Right Organic Dark Curve Cutout Accent */}
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute -top-1 -right-1 w-[140px] h-[54px] bg-[#121214] rounded-bl-[32px] z-20"
          >
            <span
              className="absolute top-0 -left-[26px] w-[26px] h-[26px]"
              style={{
                background:
                  'radial-gradient(circle at 0% 100%, transparent 26px, #121214 26.5px)',
              }}
            />
            <span
              className="absolute -bottom-[26px] right-0 w-[26px] h-[26px]"
              style={{
                background:
                  'radial-gradient(circle at 0% 100%, transparent 26px, #121214 26.5px)',
              }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Content + White Floating Checklist Card */}
            <div className="lg:col-span-7 p-6 sm:p-9 lg:p-12 flex flex-col justify-center relative z-10">
              <h2 className="font-display font-bold uppercase tracking-tight leading-[1.1] text-2xl sm:text-3xl lg:text-[34px] text-white">
                WHY COLLABORATE
                <br />
                WITH INNOTEC?
              </h2>

              <p className="mt-4 text-xs sm:text-sm leading-relaxed text-white/90 max-w-[520px]">
                Collaborating with Innotec guarantees a transformative
                experience for your business. Our team of seasoned experts
                brings a wealth of experience to the table. With a proven track
                record of delivering cutting-edge software solutions and a
                commitment to excellence.
              </p>

              {/* Floating Light Glassmorphic Benefit Card */}
              <div className="mt-7 rounded-[24px] bg-white/95 backdrop-blur-md p-6 sm:p-7 text-[#141414] shadow-xl max-w-[540px] space-y-5">
                {benefits.map((item) => (
                  <div key={item.title} className="flex items-start gap-3.5">
                    <span className="w-7 h-7 rounded-full bg-[#F3DEC8] text-[#141414] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-4 h-4 stroke-[2.5]" />
                    </span>
                    <div>
                      <h3 className="font-display font-bold text-sm text-[#141414]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#5A5A66] mt-0.5 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Studio Portrait Column */}
            <div className="lg:col-span-5 relative min-h-[380px] lg:min-h-[480px]">
              <Image
                src={collaborateWoman}
                alt="Innotec solution consultant reviewing architecture on a laptop"
                fill
                referrerPolicy="no-referrer"
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover object-top"
              />
              {/* Soft left edge gradient blend into the purple-lavender backdrop */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#C8A3EC] via-[#C8A3EC]/40 to-transparent"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
