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
      "We run all VPS, VDS, Dedicated, Game, and Bot servers on a 99.99% uptime setup. Good data centers, backup power, and multi-route networks so your server doesn't drop randomly.",
  },
  {
    id: 'ddos',
    question: 'Is DDoS protection really free?',
    answer:
      'Yes. Every server gets always-on DDoS filtering at no extra cost. It blocks large network floods and game-specific attacks automatically without adding ping spikes.',
  },
  {
    id: 'setup-time',
    question: 'How fast do I get my server after ordering?',
    answer:
      'VPS, VDS, Game Servers, Bot Hosting, Web Hosting, and Domains usually deploy automatically in under 60 seconds. Bare-metal Dedicated and AI GPU servers take about 1 to 4 hours to set up.',
  },
  {
    id: 'domains',
    question: 'Can I register a domain and manage DNS here?',
    answer:
      'Yeah, you can buy a new domain or transfer an existing one directly from the dashboard, with free SSL and fast DNS controls.',
  },
  {
    id: 'minecraft-lavalink',
    question: 'Do you support Minecraft, FiveM, and Lavalink?',
    answer:
      'Yes. Game servers have one-click installers for PaperMC, Forge, Fabric, Purpur, FiveM, and Rust. Bot hosting supports 24/7 Lavalink nodes plus Node.js, Python, and Java.',
  },
  {
    id: 'vps-vs-vds',
    question: 'What is the actual difference between VPS, VDS, and Dedicated?',
    answer:
      'VPS shares CPU cores and is great for smaller apps, bots, and sites. VDS gives you dedicated CPU threads so performance stays steady. Dedicated gives you the entire physical server to yourself.',
  },
];

const rightFaqs: FaqItem[] = [
  {
    id: 'discord-boosts',
    question: 'Do you give free servers for Discord boosts?',
    answer:
      'Yes—if you boost our Discord server, you can claim a free 6GB server with full features and support. Just open a ticket or check the Discord rewards channel after boosting.',
  },
  {
    id: 'upgrades',
    question: 'Can I upgrade RAM, CPU, or storage later?',
    answer:
      'Yes, anytime from your dashboard. You can bump up RAM, CPU, or NVMe storage in a few clicks without wiping your files or losing your server data.',
  },
  {
    id: 'ai-servers',
    question: 'Do you have GPU servers for AI projects?',
    answer:
      'Yes, we offer dedicated GPU AI servers with high-VRAM cards, NVMe drives, and CUDA-ready setups for running LLMs, image models, or training workloads.',
  },
  {
    id: 'locations',
    question: 'Where are your server locations?',
    answer:
      'We have nodes across North America, Europe, and Asia-Pacific so you can pick the closest location for low ping to your players and users.',
  },
  {
    id: 'backups-migrations',
    question: 'Are backups included and how do migrations work?',
    answer:
      "Automated backups are available on Game, Bot, Web, and VPS plans with one-click restore. Moving from another host? Open a ticket or ping us on Discord and we'll migrate your world, bot, or site with almost zero downtime.",
  },
  {
    id: 'support',
    question: 'How fast is support if something breaks?',
    answer:
      'Our team is active 24/7 on tickets and Discord. You talk directly to real people who actually use and manage servers—no endless bot loops.',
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
