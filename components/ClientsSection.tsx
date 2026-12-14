'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Swords,
  Flame,
  Crown,
  Shield,
  Play,
  Radio,
  Video,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';

interface SmpPartner {
  id: string;
  type: 'smp';
  name: string;
  ip: string;
  tag: string;
  icon: React.ComponentType<{ className?: string }>;
  floatDuration: string;
  floatDelay: string;
  staggerClass: string;
}

interface CreatorPartner {
  id: string;
  type: 'creator';
  name: string;
  handle: string;
  url: string;
  tag: string;
  icon: React.ComponentType<{ className?: string }>;
  floatDuration: string;
  floatDelay: string;
  staggerClass: string;
}

type CommunityPartner = SmpPartner | CreatorPartner;

// Easily swap in your real SMP server IPs, Creator channel links, or custom logo images below
const topRowPartners: CommunityPartner[] = [
  {
    id: 'aether-smp',
    type: 'smp',
    name: 'AetherSMP',
    ip: 'play.aethersmp.net',
    tag: 'Minecraft SMP',
    icon: Swords,
    floatDuration: '5.2s',
    floatDelay: '-0.6s',
    staggerClass: 'md:-translate-y-2',
  },
  {
    id: 'kairo-plays',
    type: 'creator',
    name: 'KairoPlays',
    handle: 'youtube.com/@kairoplays',
    url: 'https://youtube.com/@kairoplays',
    tag: 'Creator · YouTube',
    icon: Play,
    floatDuration: '5.8s',
    floatDelay: '-2.3s',
    staggerClass: 'md:translate-y-3',
  },
  {
    id: 'obsidian-craft',
    type: 'smp',
    name: 'ObsidianCraft',
    ip: 'mc.obsidiancraft.gg',
    tag: 'Hardcore SMP',
    icon: Flame,
    floatDuration: '4.9s',
    floatDelay: '-1.4s',
    staggerClass: 'md:-translate-y-1',
  },
];

const bottomRowPartners: CommunityPartner[] = [
  {
    id: 'nova-streams',
    type: 'creator',
    name: 'NovaStreams',
    handle: 'twitch.tv/novastreams',
    url: 'https://twitch.tv/novastreams',
    tag: 'Creator · Twitch',
    icon: Radio,
    floatDuration: '5.6s',
    floatDelay: '-3.1s',
    staggerClass: 'md:translate-y-2',
  },
  {
    id: 'void-realms',
    type: 'smp',
    name: 'VoidRealms',
    ip: 'join.voidrealms.net',
    tag: 'Lifesteal SMP',
    icon: Crown,
    floatDuration: '6.0s',
    floatDelay: '-0.9s',
    staggerClass: 'md:-translate-y-3',
  },
  {
    id: 'vexel-craft',
    type: 'creator',
    name: 'VexelCraft',
    handle: 'youtube.com/@vexelcraft',
    url: 'https://youtube.com/@vexelcraft',
    tag: 'Creator · YouTube',
    icon: Video,
    floatDuration: '5.1s',
    floatDelay: '-2.6s',
    staggerClass: 'md:translate-y-2.5',
  },
  {
    id: 'frostbyte-smp',
    type: 'smp',
    name: 'FrostByte SMP',
    ip: 'play.frostbytesmp.org',
    tag: 'Modded SMP',
    icon: Shield,
    floatDuration: '5.5s',
    floatDelay: '-1.8s',
    staggerClass: 'md:-translate-y-1.5',
  },
];

function copyTextFallback(text: string) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand('copy');
  } finally {
    document.body.removeChild(textarea);
  }
}

function PartnerBadge({
  partner,
  copiedId,
  onCopyIp,
}: {
  partner: CommunityPartner;
  copiedId: string | null;
  onCopyIp: (id: string, ip: string) => void;
}) {
  const Icon = partner.icon;
  const isCopied = copiedId === partner.id;

  const wrapperStyle: React.CSSProperties = {
    animationDuration: partner.floatDuration,
    animationDelay: partner.floatDelay,
  };

  if (partner.type === 'smp') {
    return (
      <div className={`relative ${partner.staggerClass}`}>
        <div className="animate-community-float" style={wrapperStyle}>
          <button
            type="button"
            onClick={() => onCopyIp(partner.id, partner.ip)}
            aria-label={`Copy ${partner.name} server IP ${partner.ip}`}
            className={`group relative flex items-center gap-3 rounded-2xl px-4 py-3 sm:px-5 sm:py-3.5 text-left border transition-[background-color,border-color,transform] duration-200 ease-out active:scale-[0.97] cursor-pointer ${
              isCopied
                ? 'bg-[#1F1A2B] border-[#9553FF]/60'
                : 'bg-[#18181E] hover:bg-[#1E1E26] border-white/[0.08] hover:border-[#9553FF]/45'
            }`}
          >
            {/* Copied Toast Popover */}
            <AnimatePresence>
              {isCopied && (
                <motion.span
                  initial={{ opacity: 0, y: 6, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.95 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  role="status"
                  className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-1 rounded-full bg-[#9553FF] text-white text-[11px] font-semibold px-3 py-1 shadow-md whitespace-nowrap"
                >
                  <Check className="w-3 h-3 stroke-[2.5]" />
                  <span>IP Copied!</span>
                </motion.span>
              )}
            </AnimatePresence>

            <span className="w-10 h-10 rounded-xl bg-[#9553FF]/12 border border-[#9553FF]/25 text-[#C296FF] flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:bg-[#9553FF]/20">
              <Icon className="w-5 h-5" />
            </span>

            <span className="min-w-0 flex flex-col">
              <span className="font-display font-bold text-sm sm:text-[15px] text-white tracking-tight leading-tight flex items-center gap-2">
                <span className="truncate">{partner.name}</span>
              </span>
              <span className="mt-0.5 text-[11px] font-mono text-white/50 group-hover:text-white/75 transition-colors duration-200 flex items-center gap-1.5">
                <span className="truncate">{partner.ip}</span>
                {isCopied ? (
                  <Check className="w-3 h-3 text-[#C296FF] shrink-0" />
                ) : (
                  <Copy className="w-3 h-3 text-white/35 group-hover:text-[#C296FF] shrink-0 transition-colors duration-200" />
                )}
              </span>
            </span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${partner.staggerClass}`}>
      <div className="animate-community-float" style={wrapperStyle}>
        <a
          href={partner.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${partner.name} channel (opens in a new tab)`}
          className="group flex items-center gap-3 rounded-2xl bg-[#18181E] hover:bg-[#1E1E26] border border-white/[0.08] hover:border-[#F3DEC8]/40 px-4 py-3 sm:px-5 sm:py-3.5 text-left transition-[background-color,border-color,transform] duration-200 ease-out active:scale-[0.97]"
        >
          <span className="w-10 h-10 rounded-xl bg-[#F3DEC8]/10 border border-[#F3DEC8]/25 text-[#F3DEC8] flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:bg-[#F3DEC8]/18">
            <Icon className="w-5 h-5" />
          </span>

          <span className="min-w-0 flex flex-col">
            <span className="font-display font-bold text-sm sm:text-[15px] text-white tracking-tight leading-tight flex items-center gap-1.5">
              <span className="truncate">{partner.name}</span>
              <ExternalLink className="w-3 h-3 text-white/35 group-hover:text-[#F3DEC8] shrink-0 transition-colors duration-200" />
            </span>
            <span className="mt-0.5 text-[11px] text-white/50 group-hover:text-white/75 transition-colors duration-200 truncate">
              {partner.tag}
            </span>
          </span>
        </a>
      </div>
    </div>
  );
}

function MobilePartnerCircle({
  partner,
  index,
  copiedId,
  onCopyIp,
}: {
  partner: CommunityPartner;
  index: number;
  copiedId: string | null;
  onCopyIp: (id: string, ip: string) => void;
}) {
  const Icon = partner.icon;
  const isCopied = copiedId === partner.id;
  const mobileOffset = index % 2 === 1 ? 'translate-y-1.5' : '-translate-y-1';

  const wrapperStyle: React.CSSProperties = {
    animationDuration: partner.floatDuration,
    animationDelay: partner.floatDelay,
  };

  if (partner.type === 'smp') {
    return (
      <div className={`relative ${mobileOffset}`}>
        <div className="animate-community-float" style={wrapperStyle}>
          <button
            type="button"
            onClick={() => onCopyIp(partner.id, partner.ip)}
            aria-label={`Copy ${partner.name} server IP ${partner.ip}`}
            className="group relative flex flex-col items-center w-[74px] cursor-pointer focus-visible:outline-none"
          >
            <AnimatePresence>
              {isCopied && (
                <motion.span
                  initial={{ opacity: 0, y: 6, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.95 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  role="status"
                  className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 z-30 inline-flex items-center gap-1 rounded-full bg-[#9553FF] text-white text-[10px] font-semibold px-2.5 py-0.5 shadow-md whitespace-nowrap"
                >
                  <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  <span>IP Copied!</span>
                </motion.span>
              )}
            </AnimatePresence>

            <span
              className={`relative w-14 h-14 rounded-full flex items-center justify-center border shadow-[0_8px_20px_rgba(0,0,0,0.35)] transition-[background-color,border-color,transform] duration-200 ease-out active:scale-95 ${
                isCopied
                  ? 'bg-[#261B3B] border-[#9553FF] text-white'
                  : 'bg-[#191822] border-[#9553FF]/45 text-[#C296FF]'
              }`}
            >
              <Icon className="w-6 h-6" />
              <span className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-[#121214] border border-[#9553FF]/50 text-[#C296FF] flex items-center justify-center">
                {isCopied ? (
                  <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                ) : (
                  <Copy className="w-2.5 h-2.5" />
                )}
              </span>
            </span>

            <span className="mt-1.5 w-full truncate text-center font-display font-semibold text-[10.5px] leading-tight text-white/85">
              {partner.name}
            </span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${mobileOffset}`}>
      <div className="animate-community-float" style={wrapperStyle}>
        <a
          href={partner.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${partner.name} channel (opens in a new tab)`}
          className="group relative flex flex-col items-center w-[74px] focus-visible:outline-none"
        >
          <span className="relative w-14 h-14 rounded-full bg-[#191822] border border-[#F3DEC8]/35 text-[#F3DEC8] flex items-center justify-center shadow-[0_8px_20px_rgba(0,0,0,0.35)] transition-[background-color,border-color,transform] duration-200 ease-out active:scale-95">
            <Icon className="w-6 h-6" />
            <span className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-[#121214] border border-[#F3DEC8]/45 text-[#F3DEC8] flex items-center justify-center">
              <ExternalLink className="w-2.5 h-2.5" />
            </span>
          </span>

          <span className="mt-1.5 w-full truncate text-center font-display font-semibold text-[10.5px] leading-tight text-white/85">
            {partner.name}
          </span>
        </a>
      </div>
    </div>
  );
}

const allPartners: CommunityPartner[] = [...topRowPartners, ...bottomRowPartners];

export default function ClientsSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyIp = async (id: string, ip: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(ip);
      } else {
        copyTextFallback(ip);
      }
    } catch {
      copyTextFallback(ip);
    }

    setCopiedId(id);
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = setTimeout(() => {
      setCopiedId(null);
    }, 2200);
  };

  return (
    <section
      id="clients"
      className="relative w-full max-w-full overflow-hidden pt-12 pb-12 sm:pt-18 sm:pb-16 md:pt-28 md:pb-24"
    >
      <div className="w-full max-w-[1100px] mx-auto px-4 sm:px-6 md:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-block rounded-full bg-[#F3DEC8] text-[#141414] text-xs font-semibold px-6 py-2">
            Our Community
          </span>

          <h2 className="mt-4 sm:mt-5 font-display font-bold uppercase tracking-tight leading-[1.12] text-2xl sm:text-3xl md:text-4xl text-white text-balance">
            LEVEL UP YOUR
            <br />
            SETUP WITH US
          </h2>

          <p className="mt-3.5 sm:mt-4 text-xs sm:text-sm leading-relaxed text-white/60 max-w-[540px] mx-auto">
            Top Minecraft SMPs, gaming communities, and content creators trust
            Legacy Cloud to keep their servers lag-free and their streams
            running smoothly around the clock.
          </p>

          {/* Subtle legend hint */}
          <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[11px] text-white/45">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#9553FF]" />
              Tap any SMP to copy IP
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F3DEC8]" />
              Tap any Creator to visit channel
            </span>
          </div>
        </motion.div>

        {/* Mobile Compact Floating Circle Cluster (3-4 per row, short & playful) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="md:hidden mt-9 pt-2 pb-2 mx-auto max-w-[340px] sm:max-w-[430px] flex flex-wrap items-center justify-center gap-x-3.5 gap-y-5 sm:gap-x-6 sm:gap-y-6"
        >
          {allPartners.map((partner, index) => (
            <MobilePartnerCircle
              key={partner.id}
              partner={partner}
              index={index}
              copiedId={copiedId}
              onCopyIp={handleCopyIp}
            />
          ))}
        </motion.div>

        {/* Desktop Staggered Constellation (Unchanged) */}
        <div className="hidden md:block">
          {/* Row 1: Staggered 3-item constellation */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="mt-14 flex flex-wrap items-center justify-center gap-8"
          >
            {topRowPartners.map((partner) => (
              <PartnerBadge
                key={partner.id}
                partner={partner}
                copiedId={copiedId}
                onCopyIp={handleCopyIp}
              />
            ))}
          </motion.div>

          {/* Row 2: Staggered 4-item constellation offset cleanly beneath Row 1 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center justify-center gap-7"
          >
            {bottomRowPartners.map((partner) => (
              <PartnerBadge
                key={partner.id}
                partner={partner}
                copiedId={copiedId}
                onCopyIp={handleCopyIp}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
