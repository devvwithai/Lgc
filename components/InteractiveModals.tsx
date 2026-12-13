'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import type { CaseStudy } from './WorkShowcaseSection';

interface ConsultationModalProps {
  isOpen: boolean;
  initialTopic: string;
  onClose: () => void;
}

function ConsultationFormContent({
  initialTopic,
  onClose,
}: {
  initialTopic: string;
  onClose: () => void;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(initialTopic || '');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address so we can reply.');
      return;
    }
    if (!message.trim()) {
      setError('Tell us a bit about what you want to host (game, bot, VPS, domain, etc.).');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="py-6 text-center">
        <div className="w-14 h-14 rounded-full bg-[#9553FF]/20 border border-[#9553FF]/40 text-[#9553FF] flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3
          id="consultation-modal-title"
          className="font-display font-bold text-2xl text-white"
        >
          You&apos;re All Set!
        </h3>
        <p className="mt-2.5 text-sm text-white/65 leading-relaxed">
          Thanks, {name}! A real human on our Legacy Cloud team just got your
          note and will email{' '}
          <span className="text-white font-medium">{email}</span> shortly to get
          your server up and running.
        </p>
        <button
          type="button"
          onClick={onClose}
          className="mt-6 rounded-full bg-[#F3DEC8] hover:bg-[#FAF0E4] text-[#141414] font-semibold text-sm px-7 py-2.5 transition-colors cursor-pointer"
        >
          Back to Site
        </button>
      </div>
    );
  }

  return (
    <div>
      <span className="inline-block rounded-full bg-[#9553FF]/20 text-[#C296FF] text-xs font-semibold px-3.5 py-1 mb-3">
        Ready In Minutes
      </span>
      <h3
        id="consultation-modal-title"
        className="font-display font-bold text-2xl text-white pr-8"
      >
        Let&apos;s Get Your Server Online
      </h3>
      <p className="mt-1.5 text-xs sm:text-sm text-white/60">
        Minecraft SMP, Discord bot, VPS, VDS, Dedicated, AI server, web hosting,
        or a domain—tell us what you&apos;re building and we&apos;ll hook you
        up.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-medium text-white/75 mb-1.5"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Morgan"
            className="w-full rounded-xl bg-[#121215] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#9553FF]"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-medium text-white/75 mb-1.5"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@domain.com"
            className="w-full rounded-xl bg-[#121215] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#9553FF]"
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs font-medium text-white/75 mb-1.5"
          >
            What Are You Hosting?
          </label>
          <textarea
            id="contact-message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="e.g., Modded Minecraft SMP for 20 friends, 24/7 Discord bot + Lavalink, fast VPS, or a new domain..."
            className="w-full rounded-xl bg-[#121215] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#9553FF] resize-none"
          />
        </div>

        {error && (
          <p role="alert" className="text-xs text-[#FF8A8A] font-medium">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F3DEC8] hover:bg-[#FAF0E4] text-[#141414] font-semibold text-sm py-3 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
        >
          <span>Let&apos;s Get Started</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}

export function ConsultationModal({
  isOpen,
  initialTopic,
  onClose,
}: ConsultationModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="consultation-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[480px] max-h-[90vh] overflow-y-auto rounded-[28px] bg-[#1A1A1F] border border-white/10 p-6 sm:p-8 text-white shadow-2xl relative"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-white/70 hover:text-white flex items-center justify-center transition-all duration-300 ease-in-out cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <ConsultationFormContent
              key={initialTopic}
              initialTopic={initialTopic}
              onClose={onClose}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onStartSimilar: (topic: string) => void;
}

export function CaseStudyModal({
  study,
  onClose,
  onStartSimilar,
}: CaseStudyModalProps) {
  return (
    <AnimatePresence>
      {study && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[640px] max-h-[90vh] overflow-y-auto rounded-[28px] bg-[#1A1A1F] border border-white/10 text-white shadow-2xl relative"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative h-56 sm:h-64 w-full">
              <Image
                src={study.image}
                alt={study.imageAlt}
                fill
                referrerPolicy="no-referrer"
                sizes="640px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1F] via-[#1A1A1F]/30 to-transparent" />
              <div className="absolute bottom-4 left-6 right-6">
                <div className="text-xs font-medium text-[#F3DEC8]">
                  {study.industry}
                </div>
                <h3
                  id="case-study-modal-title"
                  className="font-display font-bold text-2xl sm:text-3xl text-white mt-0.5"
                >
                  {study.title}
                </h3>
              </div>
            </div>

            <div className="p-5 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {study.metrics.map((m) => (
                  <div
                    key={m.value}
                    className="rounded-2xl bg-[#121215] border border-white/[0.06] p-4"
                  >
                    <div className="font-display font-extrabold text-2xl text-[#9553FF] tabular-nums">
                      {m.value}
                    </div>
                    <div className="text-[11px] text-white/60 mt-1 leading-snug">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4 text-sm leading-relaxed text-white/75">
                <div>
                  <h4 className="font-display font-semibold text-white mb-1">
                    The Challenge
                  </h4>
                  <p>{study.challenge}</p>
                </div>
                <div>
                  <h4 className="font-display font-semibold text-white mb-1">
                    Legacy Cloud Setup
                  </h4>
                  <p>{study.solution}</p>
                </div>
              </div>

              <div className="text-xs text-white/55">
                <span className="text-white/80 font-medium">Infrastructure: </span>
                {study.stack.join(' · ')}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs text-white/60 hover:text-white transition-colors cursor-pointer"
                >
                  Close preview
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = study.title;
                    onClose();
                    onStartSimilar(`I'd love a setup like ${title}`);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#9553FF] hover:bg-[#A66BFF] text-white font-semibold text-xs px-5 py-2.5 transition-colors cursor-pointer"
                >
                  <span>Build a Setup Like This</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
