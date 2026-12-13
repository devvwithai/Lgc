'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const leftFaqs: FaqItem[] = [
  {
    id: 'uptime',
    question: 'Will my server actually stay online?',
    answer:
      'Yep! We back every VPS, VDS, Dedicated Server, Game Server, and Bot Hosting plan with a 99.99% uptime promise. Our machines sit in top-tier data centers with backup power and fast multi-route networks so your world or app stays live.',
  },
  {
    id: 'ddos',
    question: 'Is DDoS protection included for free?',
    answer:
      'Yes—every single server comes with always-on DDoS protection at zero extra cost. It filters out both huge network floods and game-specific attacks automatically without messing up your ping.',
  },
  {
    id: 'setup-time',
    question: 'How long does setup take after I order?',
    answer:
      'VPS Hosting, Game Servers, Bot Hosting, Web Hosting, and Domains go live automatically in about 60 seconds. Custom bare-metal Dedicated and AI Servers are usually ready within 1 to 4 hours.',
  },
  {
    id: 'domains',
    question: 'Can I grab a domain and set up DNS here too?',
    answer:
      'For sure! You can register a brand-new domain or transfer one you already own right inside your Legacy Cloud dashboard—complete with free SSL certificates and fast DNS management.',
  },
  {
    id: 'minecraft-lavalink',
    question: 'Do you support Minecraft, FiveM, and Lavalink?',
    answer:
      '100%! Our Game Servers have 1-click installers for Minecraft (Paper, Forge, Fabric, Purpur), FiveM, and Rust. And our Bot Hosting supports 24/7 Lavalink music nodes along with Node.js, Python, and Java.',
  },
  {
    id: 'vps-vs-vds',
    question: "What's the difference between VPS, VDS, and Dedicated?",
    answer:
      'A VPS is great for everyday apps, bots, and sites on fast shared CPUs. A VDS gives you your own dedicated CPU threads for steady speed, and a Dedicated Server hands you the whole physical machine.',
  },
];

const rightFaqs: FaqItem[] = [
  {
    id: 'upgrades',
    question: 'Can I upgrade my RAM or storage later?',
    answer:
      'Anytime! You can bump up your RAM, CPU, or NVMe storage straight from your panel in a few clicks—no wiping your world, no losing files, and barely any downtime.',
  },
  {
    id: 'ai-servers',
    question: 'Do you have GPU servers for AI projects?',
    answer:
      'Yes! We offer dedicated GPU AI servers loaded with high-VRAM cards, fast NVMe drives, and ready-to-go CUDA setups—great for running LLMs, image models, or training runs.',
  },
  {
    id: 'locations',
    question: 'Where are your server locations?',
    answer:
      'We have low-ping locations across North America, Europe, and Asia-Pacific so your friends, players, and visitors always connect to a server close to them.',
  },
  {
    id: 'backups',
    question: 'Are backups included in case something breaks?',
    answer:
      'Yep! Game Servers, Bot Hosting, Web Hosting, and VPS plans all let you schedule automatic backups and roll back in one click if a bad plugin or update breaks things.',
  },
  {
    id: 'migrations',
    question: 'Can you help move my server from another host?',
    answer:
      'Happy to! Just open a ticket or hop in our Discord, and our team will help move your Minecraft world, Discord bot, website, or VPS over to Legacy Cloud with almost zero downtime.',
  },
  {
    id: 'support',
    question: 'How fast can I get help if I run into an issue?',
    answer:
      'Our team is around 24/7 on live tickets and Discord. You will always talk to a real human who knows hosting inside and out—never a frustrating bot loop.',
  },
];

function FaqAccordionCard({
  item,
  isOpen,
  onToggle,
}: {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="w-full max-w-full rounded-[16px] sm:rounded-[18px] bg-[#1C1C20] border border-white/[0.07] hover:border-white/[0.14] transition-all duration-300 ease-in-out overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full min-h-[56px] px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-3 sm:gap-4 text-left cursor-pointer transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#9553FF]"
      >
        <span className="min-w-0 flex-1 font-display font-medium text-[13px] sm:text-[13.5px] leading-snug text-white/95 break-words">
          {item.question}
        </span>
        <ChevronDown
          className={`w-4 h-4 shrink-0 text-white/55 transition-transform duration-300 ease-in-out ${
            isOpen ? 'rotate-180 text-[#9553FF]' : ''
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="px-4 sm:px-6 pb-4 sm:pb-5 text-xs sm:text-[13px] leading-relaxed text-white/62 border-t border-white/[0.05] pt-3.5">
              {item.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>('uptime');

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="relative w-full max-w-full overflow-hidden py-12 sm:py-16 md:py-24"
    >
      <div className="w-full max-w-[1140px] mx-auto px-4 sm:px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <span className="inline-block rounded-full bg-[#F3DEC8] text-[#141414] text-xs font-semibold px-6 py-2">
            Got Questions?
          </span>

          <h2 className="mt-4 sm:mt-5 font-display font-bold uppercase tracking-tight leading-[1.12] text-2xl sm:text-3xl md:text-4xl text-white">
            FREQUENTLY ASKED
            <br />
            QUESTIONS
          </h2>
        </motion.div>

        <div className="mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 lg:gap-5 items-start">
          <div className="space-y-3 sm:space-y-4">
            {leftFaqs.map((item) => (
              <FaqAccordionCard
                key={item.id}
                item={item}
                isOpen={openId === item.id}
                onToggle={() => toggleItem(item.id)}
              />
            ))}
          </div>

          <div className="space-y-3 sm:space-y-4">
            {rightFaqs.map((item) => (
              <FaqAccordionCard
                key={item.id}
                item={item}
                isOpen={openId === item.id}
                onToggle={() => toggleItem(item.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
