'use client';

import React from 'react';
import { motion } from 'motion/react';
import {
  IbmWordmark,
  MicrosoftWordmark,
  MetaWordmark,
  AdobeWordmark,
  AccentureWordmark,
  SalesforceWordmark,
  CiscoWordmark,
} from './BrandMarks';

export default function ClientsSection() {
  return (
    <section
      id="clients"
      className="relative w-full max-w-full overflow-hidden pt-14 pb-12 sm:pt-20 sm:pb-16 md:pt-28 md:pb-24"
    >
      <div className="w-full max-w-[1100px] mx-auto px-4 sm:px-6 md:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-block rounded-full bg-[#F3DEC8] text-[#141414] text-xs font-semibold px-6 py-2">
            Our Clients
          </span>

          <h2 className="mt-4 sm:mt-5 font-display font-bold uppercase tracking-tight leading-[1.12] text-2xl sm:text-3xl md:text-4xl text-white text-balance">
            SCALE ON ANOTHER
            <br />
            LEVEL WITH US
          </h2>

          <p className="mt-3.5 sm:mt-4 text-xs sm:text-sm leading-relaxed text-white/55 max-w-[520px] mx-auto">
            From high-traffic gaming networks and developer platforms to global
            enterprises, thousands of mission-critical servers run seamlessly on
            Legacy Cloud infrastructure every day.
          </p>
        </motion.div>

        {/* Row 1: 3 Enterprise Logos — balanced 2+1 centered grid on phones, 3-column on sm+ */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 sm:mt-14 grid grid-cols-2 sm:grid-cols-3 gap-y-8 gap-x-4 sm:gap-12 items-center justify-items-center w-full max-w-[760px] mx-auto"
        >
          <div className="max-w-full flex items-center justify-center opacity-90 hover:opacity-100 transition-all duration-300 ease-in-out scale-85 sm:scale-100">
            <IbmWordmark />
          </div>
          <div className="max-w-full flex items-center justify-center opacity-90 hover:opacity-100 transition-all duration-300 ease-in-out scale-85 sm:scale-100">
            <MicrosoftWordmark />
          </div>
          <div className="col-span-2 sm:col-span-1 max-w-full flex items-center justify-center opacity-90 hover:opacity-100 transition-all duration-300 ease-in-out scale-85 sm:scale-100">
            <MetaWordmark />
          </div>
        </motion.div>

        {/* Row 2: 4 Enterprise Logos — crisp 2x2 grid on phones, 4-column on md+ */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 sm:mt-12 grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-4 md:gap-12 items-center justify-items-center w-full max-w-[920px] mx-auto"
        >
          <div className="max-w-full flex items-center justify-center opacity-90 hover:opacity-100 transition-all duration-300 ease-in-out scale-85 sm:scale-100">
            <AdobeWordmark />
          </div>
          <div className="max-w-full flex items-center justify-center opacity-90 hover:opacity-100 transition-all duration-300 ease-in-out scale-85 sm:scale-100">
            <AccentureWordmark />
          </div>
          <div className="max-w-full flex items-center justify-center opacity-90 hover:opacity-100 transition-all duration-300 ease-in-out scale-85 sm:scale-100">
            <SalesforceWordmark />
          </div>
          <div className="max-w-full flex items-center justify-center opacity-90 hover:opacity-100 transition-all duration-300 ease-in-out scale-85 sm:scale-100">
            <CiscoWordmark />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
