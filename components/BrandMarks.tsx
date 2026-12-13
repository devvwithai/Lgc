import React from 'react';
import { Cloud } from 'lucide-react';

export function InnotecLogo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span className="inline-flex items-center gap-[3px]" aria-hidden="true">
        <span className="w-[3px] h-5 rounded-full bg-[#9553FF]" />
        <span className="w-[5px] h-5 rounded-l-full border-l-[3px] border-y-[2px] border-[#9553FF]/85" />
        <span className="w-4 h-4 rounded-full border-[3px] border-[#9553FF]" />
      </span>
      <span className="font-display font-bold text-xl tracking-tight text-white">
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
