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
    id: 'industries',
    question: 'What industries does Innotec serve?',
    answer:
      'Innotec caters to a diverse range of industries, including but not limited to finance, healthcare, e-commerce, and manufacturing.',
  },
  {
    id: 'technologies',
    question: 'What technologies does Innotec specialize in?',
    answer:
      'We specialize in Next.js, TypeScript, React, Node.js, Python, cloud-native AWS/GCP/Azure infrastructure, Kubernetes, cybersecurity automation, and applied machine learning pipelines.',
  },
  {
    id: 'quality',
    question: 'How does Innotec ensure the quality of its software solutions?',
    answer:
      'Every project follows automated CI/CD quality gates, peer-reviewed architecture design, comprehensive unit and end-to-end test suites, and continuous performance profiling.',
  },
  {
    id: 'support',
    question:
      'Can Innotec provide ongoing support and maintenance after project completion?',
    answer:
      'Yes. We offer flexible post-launch SLA tiers covering 24/7 uptime monitoring, security patching, cloud cost optimization, and iterative feature roadmaps.',
  },
  {
    id: 'communication',
    question:
      'How does Innotec handle communication during the development process?',
    answer:
      'You get a dedicated technical lead, shared Slack/Teams channels, bi-weekly interactive sprint demos, and transparent milestone tracking from day one.',
  },
  {
    id: 'legacy',
    question: 'Can Innotec assist with legacy system modernization?',
    answer:
      'Absolutely. We execute zero-downtime strangler-fig migrations, API wrapping, and database modernization to transition legacy systems into scalable cloud architectures.',
  },
];

const rightFaqs: FaqItem[] = [
  {
    id: 'quote',
    question: 'How can I request a quote for services?',
    answer:
      'Use the "Try it Free" or "Let\'s Talk" button anywhere on this page to describe your goals. Our solution architects respond within one business day with a clear scope and estimate.',
  },
  {
    id: 'web-mobile',
    question: 'Is Innotec experienced in both web and mobile development?',
    answer:
      'Yes. Our teams deliver responsive web applications, cross-platform mobile apps, and unified API backends tailored for seamless multi-device experiences.',
  },
  {
    id: 'duration',
    question:
      'What is the typical duration of a software development project with Innotec?',
    answer:
      'MVP launches typically span 6 to 10 weeks, while full enterprise platform transformations are delivered in phased 3-to-6-month release tracks.',
  },
  {
    id: 'engagement',
    question: 'Does Innotec offer flexible engagement models?',
    answer:
      'We support fixed-scope delivery, dedicated embedded engineering squads, and technical advisory retainers tailored to your budget and roadmap velocity.',
  },
  {
    id: 'requirements',
    question:
      "What steps does Innotec take to understand the client's specific business requirements?",
    answer:
      'Every engagement starts with structured stakeholder discovery workshops, technical architecture audits, and interactive user-journey mapping before a single line of code is written.',
  },
  {
    id: 'startups',
    question: 'Is Innotec open to collaboration with startups?',
    answer:
      'Yes! We partner closely with funded startups and high-growth founders to turn ambitious product visions into resilient, investor-ready software platforms.',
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
  const [openId, setOpenId] = useState<string | null>('industries');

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
