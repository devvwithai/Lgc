import React from 'react';
import Image from 'next/image';
import { Cloud } from 'lucide-react';

export function InnotecLogo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <Image
        src="/assets/aistudio/20261215_184216_95eaf764.png"
        alt="Legacy Cloud logo"
        width={52}
        height={52}
        priority
        referrerPolicy="no-referrer"
        className="w-10 h-10 sm:w-12 sm:h-12 md:w-[52px] md:h-[52px] object-contain shrink-0"
      />
      <span className="font-display font-bold text-xl sm:text-[22px] tracking-tight text-white">
        Legacy Cloud
      </span>
    </span>
  );
}

export function IbmWordmark({ muted = false }: { muted?: boolean }) {
  return (
    <span
      className={`font-display font-extrabold tracking-[0.14em] select-none leading-none ${
        muted
          ? 'text-2xl text-white/35'
          : 'text-3xl md:text-4xl text-[#4D88BC]'
      }`}
      style={{
        WebkitMaskImage:
          'repeating-linear-gradient(to bottom, #000 0px, #000 2.5px, transparent 2.5px, transparent 4.5px)',
        maskImage:
          'repeating-linear-gradient(to bottom, #000 0px, #000 2.5px, transparent 2.5px, transparent 4.5px)',
      }}
    >
      IBM
    </span>
  );
}

export function MicrosoftWordmark({ muted = false }: { muted?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`grid grid-cols-2 gap-[2px] ${muted ? 'w-4 h-4' : 'w-6 h-6'}`}
        aria-hidden="true"
      >
        <span className={muted ? 'bg-white/35' : 'bg-[#F25022]'} />
        <span className={muted ? 'bg-white/35' : 'bg-[#7FBA00]'} />
        <span className={muted ? 'bg-white/35' : 'bg-[#00A4EF]'} />
        <span className={muted ? 'bg-white/35' : 'bg-[#FFB900]'} />
      </span>
      <span
        className={`font-sans font-semibold tracking-tight ${
          muted
            ? 'text-base text-white/40'
            : 'text-2xl md:text-[26px] text-white/80'
        }`}
      >
        Microsoft
      </span>
    </span>
  );
}

export function CiscoWordmark({ muted = false }: { muted?: boolean }) {
  const bars = [
    'h-1.5',
    'h-3',
    'h-5',
    'h-3',
    'h-1.5',
    'h-3',
    'h-5',
    'h-3',
    'h-1.5',
  ];
  return (
    <span className="inline-flex flex-col items-center gap-1 select-none">
      <span className="flex items-end gap-[3px]" aria-hidden="true">
        {bars.map((heightClass, idx) => (
          <span
            key={idx}
            className={`w-[2.5px] rounded-full ${heightClass} ${
              muted ? 'bg-white/35' : 'bg-[#1BA0D7]'
            }`}
          />
        ))}
      </span>
      <span
        className={`font-display font-bold tracking-[0.22em] leading-none ${
          muted
            ? 'text-[11px] text-white/40'
            : 'text-sm md:text-base text-[#1BA0D7]'
        }`}
      >
        CISCO
      </span>
    </span>
  );
}

export function MetaWordmark() {
  return (
    <span className="inline-flex flex-col items-center gap-1 select-none">
      <span className="inline-flex items-center" aria-hidden="true">
        <span className="w-6 h-4 rounded-full border-[3.5px] border-[#0081FB] -mr-1.5 rotate-[-14deg]" />
        <span className="w-6 h-4 rounded-full border-[3.5px] border-[#0064E0] -ml-1.5 rotate-[14deg]" />
      </span>
      <span className="font-sans font-semibold text-xl tracking-tight text-white/90">
        Meta
      </span>
    </span>
  );
}

export function AdobeWordmark() {
  return (
    <span className="inline-flex flex-col items-center gap-1.5 select-none">
      <span
        className="w-9 h-8 rounded-[4px] bg-[#FA0F00] flex items-center justify-center font-display font-black text-white text-xl leading-none tracking-tighter"
        aria-hidden="true"
      >
        A
      </span>
      <span className="font-sans font-semibold text-xs tracking-wide text-white/85">
        Adobe
      </span>
    </span>
  );
}

export function AccentureWordmark() {
  return (
    <span className="relative inline-flex items-baseline font-display font-bold text-2xl md:text-[26px] tracking-tight text-white select-none">
      <span>accen</span>
      <span className="relative inline-block">
        <span
          className="absolute -top-3 left-0.5 text-[#A100FF] text-sm font-black leading-none"
          aria-hidden="true"
        >
          &gt;
        </span>
        t
      </span>
      <span>ure</span>
    </span>
  );
}

export function SalesforceWordmark() {
  return (
    <span className="relative inline-flex items-center justify-center select-none">
      <span className="relative inline-flex items-center justify-center px-5 py-3 rounded-full bg-[#00A1E0] shadow-md">
        <Cloud
          className="w-4 h-4 text-white/25 absolute top-1 left-2"
          aria-hidden="true"
        />
        <span className="font-display italic font-bold text-sm md:text-base text-white tracking-tight">
          salesforce
        </span>
      </span>
    </span>
  );
}

export function PaperMcWordmark() {
  return (
    <span className="inline-flex items-center gap-2 select-none text-white/38 hover:text-white/55 transition-colors duration-200">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="w-[18px] h-[18px] shrink-0"
        aria-hidden="true"
      >
        <path
          d="M21.5 3.2L2.6 10.6c-.7.3-.7 1.3 0 1.5l6.2 2.2 2.2 6.2c.3.7 1.3.7 1.5 0L21.5 3.2z"
          fill="currentColor"
          fillOpacity="0.9"
        />
        <path
          d="M9 14.2L20.8 3.9"
          stroke="#121214"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-display font-bold text-[15px] tracking-tight leading-none">
        PaperMC
      </span>
    </span>
  );
}

export function VirtualizorWordmark() {
  return (
    <span className="inline-flex items-center gap-2 select-none text-white/38 hover:text-white/55 transition-colors duration-200">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="w-[18px] h-[18px] shrink-0"
        aria-hidden="true"
      >
        <path
          d="M3.2 5.2h4.1l4.7 10.2 4.7-10.2h4.1L13.7 20h-3.4L3.2 5.2z"
          fill="currentColor"
        />
        <path
          d="M9.6 5.2h4.8L12 10.4 9.6 5.2z"
          fill="currentColor"
          fillOpacity="0.45"
        />
      </svg>
      <span className="font-display font-semibold text-[15px] tracking-tight leading-none">
        Virtualizor
      </span>
    </span>
  );
}

export function CpanelWordmark() {
  return (
    <span className="inline-flex items-center gap-1.5 select-none text-white/38 hover:text-white/55 transition-colors duration-200">
      <svg
        viewBox="0 0 28 20"
        fill="none"
        className="w-[24px] h-[17px] shrink-0"
        aria-hidden="true"
      >
        <path
          d="M11.6 6.2H7.4c-1.8 0-3.2 1.2-3.6 3l-.5 2.1c-.4 1.8.6 3.2 2.4 3.2h4.1l-.7 3H5.2C1.7 17.5-.2 14.9.5 11.4l.6-2.5C1.8 5.4 4.7 3.2 8.2 3.2h4.1l-.7 3z"
          fill="currentColor"
        />
        <path
          d="M14.3 3.2h7.6c3.2 0 5.1 2.2 4.4 5.4l-.2.9c-.7 3.1-3.3 5.2-6.6 5.2h-4.1l-.8 3.6h-3.4l3.1-15.1zm2.8 3l-1.2 5.5h3.5c1.5 0 2.7-.9 3-2.4l.1-.6c.3-1.4-.5-2.5-2-2.5h-3.4z"
          fill="currentColor"
        />
      </svg>
      <span className="font-sans font-bold text-[15px] tracking-tight leading-none">
        cPanel
      </span>
    </span>
  );
}

export function OpenCodeWordmark() {
  return (
    <span className="inline-flex items-center gap-2 select-none text-white/38 hover:text-white/55 transition-colors duration-200">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="w-[17px] h-[17px] shrink-0"
        aria-hidden="true"
      >
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="2.5"
          stroke="currentColor"
          strokeWidth="2.4"
        />
        <rect
          x="8.25"
          y="8.25"
          width="7.5"
          height="7.5"
          rx="1"
          fill="currentColor"
        />
      </svg>
      <span className="font-mono font-semibold text-[14px] tracking-tight leading-none">
        OpenCode
      </span>
    </span>
  );
}

export function DiscordIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
    </svg>
  );
}
