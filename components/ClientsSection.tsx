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
    <section id="clients" className="relative pt-20 pb-16 md:pt-28 md:pb-24">
      <div className="max-w-[1100px] mx-auto px-5 md:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-block rounded-full bg-[#F3DEC8] text-[#141414] text-xs font-semibold px-6 py-2">
            Our Clients
          </span>

          <h2 className="mt-5 font-display font-bold uppercase tracking-tight leading-[1.12] text-3xl sm:text-4xl text-white text-balance">
            GET ON ANOTHER
            <br />
            LEVEL WITH US
          </h2>

          <p className="mt-4 text-xs sm:text-sm leading-relaxed text-white/55 max-w-[520px] mx-auto">
            We&apos;ve helped big-named brands elevate their functionality and
            consistently achieve new heights in their industry, fostering
            ongoing success and growth.
          </p>
        </motion.div>

        {/* Row 1: 3 Enterprise Logos */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-12 items-center justify-items-center max-w-[760px] mx-auto"
        >
          <div className="opacity-90 hover:opacity-100 transition-opacity">
            <IbmWordmark />
          </div>
          <div className="opacity-90 hover:opacity-100 transition-opacity">
            <MicrosoftWordmark />
          </div>
          <div className="opacity-90 hover:opacity-100 transition-opacity">
            <MetaWordmark />
          </div>
        </motion.div>

        {/* Row 2: 4 Enterprise Logos */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-12 items-center justify-items-center max-w-[920px] mx-auto"
        >
          <div className="opacity-90 hover:opacity-100 transition-opacity">
            <AdobeWordmark />
          </div>
          <div className="opacity-90 hover:opacity-100 transition-opacity">
            <AccentureWordmark />
          </div>
          <div className="opacity-90 hover:opacity-100 transition-opacity">
            <SalesforceWordmark />
          </div>
          <div className="opacity-90 hover:opacity-100 transition-opacity">
            <CiscoWordmark />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
