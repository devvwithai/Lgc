'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Quote, Clock } from 'lucide-react';

interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  accent: 'purple' | 'cream';
  initials?: string;
  isPlaceholder?: boolean;
}

const testimonialPages: Testimonial[][] = [
  [
    {
      id: 'psyduck-smp',
      quote:
        'Honestly the best hosting out there—best ping and zero lag. Their AI auto server setup is goated. We run an 8GB server with 30+ players online at the same time and it handles it smoothly without a single drop.',
      name: 'Psyduck SMP',
      role: 'Minecraft SMP Owner',
      accent: 'purple',
      initials: 'PS',
    },
    {
      id: 'aayush-devkota',
      quote:
        'Got a free 6GB server just from boosting their Discord, and the experience has been awesome. Zero lag—even though it is free, it feels like a paid server with all features, proper support, and top-tier performance. With hosting this good, I will always boost them.',
      name: 'Aayush Devkota',
      role: 'Discord Booster & Server Owner',
      accent: 'cream',
      initials: 'AD',
    },
    {
      id: 'coming-soon-1',
      quote: 'More community reviews coming soon...',
      name: 'Coming Soon',
      role: '-- --',
      accent: 'purple',
      isPlaceholder: true,
    },
  ],
  [
    {
      id: 'coming-soon-2',
      quote: 'More community reviews coming soon...',
      name: 'Coming Soon',
      role: '-- --',
      accent: 'cream',
      isPlaceholder: true,
    },
    {
      id: 'coming-soon-3',
      quote: 'More community reviews coming soon...',
      name: 'Coming Soon',
      role: '-- --',
      accent: 'purple',
      isPlaceholder: true,
    },
    {
      id: 'coming-soon-4',
      quote: 'More community reviews coming soon...',
      name: 'Coming Soon',
      role: '-- --',
      accent: 'cream',
      isPlaceholder: true,
    },
  ],
];

export default function TestimonialsSection() {
  const [page, setPage] = useState(0);

  const handlePrev = () => {
    setPage((prev) => (prev === 0 ? testimonialPages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setPage((prev) => (prev === testimonialPages.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="testimonials"
      className="relative w-full max-w-full overflow-hidden pt-10 pb-12 sm:pt-12 sm:pb-16 md:pb-24 lg:-mt-8"
    >
      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-6">
          <h2 className="font-display font-bold uppercase tracking-tight leading-[1.1] text-2xl sm:text-3xl lg:text-[34px] text-white break-words">
            WHAT PLAYERS &amp;
            <br />
            DEVS SAY ABOUT US
          </h2>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonials"
              className="w-11 h-11 rounded-full border border-white/20 hover:border-white/50 text-white/60 hover:text-white flex items-center justify-center transition-all duration-300 ease-in-out hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonials"
              className="w-11 h-11 rounded-full border border-[#9553FF] text-[#9553FF] hover:bg-[#9553FF] hover:text-white flex items-center justify-center transition-all duration-300 ease-in-out hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 3 Dark Glassmorphic Testimonial Cards — compact & scannable on phones */}
        <div className="mt-7 sm:mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 lg:gap-6"
            >
              {testimonialPages[page].map((item) => (
                <article
                  key={item.id}
                  className="w-full max-w-full rounded-[22px] sm:rounded-[24px] bg-[#1B1B1F]/95 backdrop-blur-md border border-white/[0.07] p-5 sm:p-7 flex flex-col justify-between md:min-h-[290px] hover:border-white/15 hover:-translate-y-0.5 transition-all duration-300 ease-in-out"
                >
                  <div>
                    <Quote
                      className={`w-8 h-8 sm:w-10 sm:h-10 mb-3.5 sm:mb-5 rotate-180 ${
                        item.isPlaceholder
                          ? item.accent === 'purple'
                            ? 'text-[#9553FF]/50'
                            : 'text-[#F3DEC8]/50'
                          : item.accent === 'purple'
                            ? 'text-[#9553FF]'
                            : 'text-[#F3DEC8]'
                      }`}
                      fill="currentColor"
                      aria-hidden="true"
                    />
                    <p
                      className={`text-[13px] leading-[1.7] ${
                        item.isPlaceholder
                          ? 'text-white/45 italic'
                          : 'text-white/78'
                      }`}
                    >
                      {item.isPlaceholder ? (
                        item.quote
                      ) : (
                        <>&ldquo;{item.quote}&rdquo;</>
                      )}
                    </p>
                  </div>

                  <div className="mt-5 sm:mt-7 pt-4 sm:pt-5 border-t border-white/[0.06] flex items-center gap-3.5">
                    {item.isPlaceholder ? (
                      <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/[0.05] border border-white/10 text-white/35 flex items-center justify-center shrink-0">
                        <Clock className="w-4 h-4" />
                      </div>
                    ) : (
                      <div
                        className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center font-display font-bold text-xs sm:text-sm tracking-tight shrink-0 ${
                          item.accent === 'purple'
                            ? 'bg-[#9553FF]/18 border border-[#9553FF]/45 text-[#D8B9FF]'
                            : 'bg-[#F3DEC8]/14 border border-[#F3DEC8]/40 text-[#F3DEC8]'
                        }`}
                        aria-hidden="true"
                      >
                        {item.initials}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div
                        className={`font-display font-bold text-sm truncate ${
                          item.isPlaceholder ? 'text-white/55' : 'text-white'
                        }`}
                      >
                        {item.name}
                      </div>
                      <div className="text-[11px] text-white/50 mt-0.5 truncate">
                        {item.role}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
