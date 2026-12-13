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
    question: 'What server uptime guarantee does Legacy Cloud provide?',
    answer:
      'Legacy Cloud backs all VPS Hosting, VDS, Dedicated Servers, Game Servers, and Bot Hosting nodes with a 99.99% network uptime SLA—powered by redundant Tier-III data centers, dual power feeds, and multi-homed BGP routing.',
  },
  {
    id: 'ddos',
    question: 'Is DDoS protection included with every server?',
    answer:
      'Yes. Every server includes always-on enterprise L3, L4, and L7 DDoS protection at no additional cost, automatically scrubbing volumetric floods and game-specific attacks without adding noticeable latency.',
  },
  {
    id: 'setup-time',
    question: 'How fast is server setup time after I order?',
    answer:
      'VPS Hosting, Game Servers, Bot Hosting, Web Hosting, and Domain registrations are deployed automatically within 60 seconds of checkout. Custom bare-metal Dedicated and AI Servers are typically provisioned within 1 to 4 hours.',
  },
  {
    id: 'domains',
    question: 'Can I register domains and manage DNS with Legacy Cloud?',
    answer:
      'Absolutely. We offer instant domain registration, seamless transfers, free automated SSL certificates, WHOIS privacy where supported, and high-speed anycast DNS directly inside your Legacy Cloud control panel.',
  },
  {
    id: 'minecraft-lavalink',
    question: 'Do you support Minecraft, FiveM, and Lavalink hosting?',
    answer:
      'Yes! Our Game Server plans feature one-click installers for Minecraft (Paper, Forge, Fabric, Purpur), FiveM, and Rust, while our Bot Hosting includes optimized 24/7 Lavalink audio nodes alongside Node.js, Python, and Java runtimes.',
  },
  {
    id: 'vps-vs-vds',
    question: 'What is the difference between VPS, VDS, and Dedicated Servers?',
    answer:
      'VPS Hosting provides high-speed virtualized resources on NVMe host nodes, VDS gives you dedicated CPU threads for consistent throughput, and Dedicated Servers deliver 100% single-tenant bare-metal hardware for maximum power.',
  },
];

const rightFaqs: FaqItem[] = [
  {
    id: 'upgrades',
    question: 'Can I upgrade my RAM, CPU, or NVMe storage anytime?',
    answer:
      'Yes. You can instantly scale your VPS, Game Server, Bot Hosting, or Web Hosting resources up or down right from your Legacy Cloud dashboard with zero data loss and minimal interruption.',
  },
  {
    id: 'ai-servers',
    question: 'Do you offer GPU-accelerated AI servers?',
    answer:
      'Yes. Legacy Cloud provides dedicated AI servers equipped with high-VRAM GPUs, Gen4 NVMe arrays, and pre-configured CUDA environments built for model training, inference APIs, and production LLM workloads.',
  },
  {
    id: 'locations',
    question: 'Where are Legacy Cloud data centers located?',
    answer:
      'We operate low-latency edge data centers across North America, Europe, and Asia-Pacific so your players, bots, APIs, and website visitors always connect over the shortest possible network path.',
  },
  {
    id: 'backups',
    question: 'Are automated backups included for my servers and websites?',
    answer:
      'All Game Servers, Bot Hosting, Web Hosting, and VPS plans support scheduled off-site automated backups and one-click restore points so your worlds, databases, and configs stay safe.',
  },
  {
    id: 'migrations',
    question: 'Can Legacy Cloud help migrate my existing servers or sites?',
    answer:
      'Of course. Our 24/7 migration specialists transfer your existing Minecraft worlds, Discord bots, websites, domains, and VPS workloads over to Legacy Cloud with near-zero downtime.',
  },
  {
    id: 'support',
    question: 'How do I reach Legacy Cloud technical support?',
    answer:
      'Our in-house systems engineers are online 24/7/365 through live ticket support, our Discord community, and priority SLA channels for Dedicated Server and enterprise hosting customers.',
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
            Have a Question?
          </span>

          <h2 className="mt-4 sm:mt-5 font-display font-bold uppercase tracking-tight leading-[1.12] text-2xl sm:text-3xl md:text-4xl text-white">
            FREQUENTLY ASKED
            <br />
            QUESTION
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
