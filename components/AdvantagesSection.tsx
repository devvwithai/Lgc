'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowDownRight, Users, SlidersHorizontal, X } from 'lucide-react';
import legacyPurpleHands from '@/src/assets/images/legacy_purple_hands_1797206350919.jpg';
import { AdvantagesOrganicClipFrame } from './OrganicShapes';

interface TeamMember {
  id: string;
  letter: string;
  name: string;
  shortRole: string;
  role: string;
  bio: string;
  focus: string[];
  comingSoon?: boolean;
}

const teamMembers: TeamMember[] = [
  {
    id: 'raiyan',
    letter: 'R',
    name: 'Raiyan Chowdhury',
    shortRole: 'Founder & Owner',
    role: 'Founder & Owner',
    bio: 'Raiyan is the founder and handles overall hosting management. He knows game server management inside out, handles networking, and is a dedicated server expert—making sure everything runs smoothly behind the scenes.',
    focus: [
      'Hosting Management',
      'Game Servers',
      'Networking',
      'Dedicated Servers',
    ],
  },
  {
    id: 'susobhan',
    letter: 'S',
    name: 'Susobhan Baidya',
    shortRole: 'Co-Founder & Lead Tech',
    role: 'Co-Founder, Lead Technician & Developer',
    bio: "Susobhan handles around 90% of our technical side. He's a Pterodactyl and game server expert, experienced with VPS management and Virtualizor, and takes care of bot management along with overall hosting development and tech support.",
    focus: [
      'Pterodactyl & Game Servers',
      'VPS & Virtualizor',
      'Bot Management',
      'Dev & Tech Support',
    ],
  },
  {
    id: 'coming-soon-1',
    letter: 'C',
    name: 'Coming Soon',
    shortRole: 'Coming Soon',
    role: '',
    bio: 'New team member joining soon.',
    focus: [],
    comingSoon: true,
  },
  {
    id: 'coming-soon-2',
    letter: 'C',
    name: 'Coming Soon',
    shortRole: 'Coming Soon',
    role: '',
    bio: 'New team member joining soon.',
    focus: [],
    comingSoon: true,
  },
];

export default function AdvantagesSection() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  useEffect(() => {
    if (!selectedMember) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedMember(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedMember]);

  return (
    <section
      id="advantages"
      className="relative w-full max-w-full overflow-hidden py-6 sm:py-8 md:py-12"
    >
      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-full"
        >
          {/* Top-Right "Our Team" + Avatar Cluster + Arrow: stacked cleanly above card on phones to avoid clipping, nestled inside S-curve notch on md+ */}
          <div className="mb-3 md:mb-0 md:absolute md:top-0 md:right-1 z-30 flex items-center justify-between md:justify-end gap-3 sm:gap-4 md:gap-5 w-full md:w-auto">
            <span className="font-display font-semibold text-base sm:text-xl md:text-2xl text-white whitespace-nowrap">
              Our Team
            </span>

            <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
              <div className="flex -space-x-2 sm:-space-x-2.5">
                {teamMembers.map((member) => (
                  <div
                    key={member.id}
                    aria-label={
                      member.comingSoon
                        ? 'Coming Soon team member'
                        : `${member.name} — ${member.role}`
                    }
                    className={`relative w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full overflow-hidden ring-2 ring-[#121214] shadow-md flex items-center justify-center select-none transition-transform duration-300 ease-in-out hover:-translate-y-0.5 ${
                      member.comingSoon
                        ? 'bg-gradient-to-br from-[#231D34] via-[#1B1729] to-[#14111E] border border-white/12 text-[#CBB2FF]/75'
                        : 'bg-gradient-to-br from-[#5B29B8] via-[#2C1954] to-[#171127] border border-[#C69BFF]/35 text-white'
                    }`}
                  >
                    <span className="font-display font-bold text-xs sm:text-sm md:text-[15px] leading-none tracking-tight">
                      {member.letter}
                    </span>
                  </div>
                ))}
              </div>

              <a
                href="#services"
                aria-label="Explore our services"
                className="group w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full border border-white/25 hover:border-[#9553FF]/55 hover:bg-[#9553FF]/[0.08] text-white flex items-center justify-center transition-[border-color,background-color] duration-200 ease-out shrink-0"
              >
                <ArrowDownRight className="w-4 h-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Sculpted Pixel-Exact Inline SVG Clip-Path Media Card */}
          <AdvantagesOrganicClipFrame className="relative w-full min-h-[560px] sm:min-h-[540px] lg:min-h-[570px] overflow-hidden bg-[#8A3FFF] flex flex-col justify-between">
            <Image
              src={legacyPurpleHands}
              alt="Two hands reaching toward each other in silhouette against a vibrant Legacy Cloud purple backdrop"
              fill
              referrerPolicy="no-referrer"
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover object-[50%_38%] md:object-[50%_40%]"
            />

            {/* Soft dark bottom scrim so cards and lockup pop while matching the website purple tone */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121214]/76 via-[#121214]/18 to-transparent" />

            {/* Top-Left 2x2 Team Member Grid nestled cleanly in the purple shoulder above "Why Choose Us" */}
            <div className="relative z-10 pt-14 px-4 sm:pt-14 sm:px-7 md:pt-6 md:px-7 lg:pt-8 lg:px-10">
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3 w-full max-w-[248px] sm:max-w-[260px] md:max-w-[220px] lg:max-w-[276px]">
                {teamMembers.map((member) => (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => setSelectedMember(member)}
                    aria-label={
                      member.comingSoon
                        ? 'Coming Soon — New team member joining soon'
                        : `View profile of ${member.name}, ${member.role}`
                    }
                    className="group relative h-[86px] sm:h-[92px] md:h-[82px] lg:h-[96px] rounded-[16px] bg-[#161224]/45 hover:bg-[#161224]/68 border border-white/25 hover:border-white/55 p-1.5 text-left shadow-[0_10px_24px_rgba(14,8,30,0.28),inset_0_1px_0_rgba(255,255,255,0.28)] transition-[transform,border-color,background-color] duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                  >
                    <div
                      className={`relative w-full h-full rounded-[11px] overflow-hidden flex items-center justify-center border ${
                        member.comingSoon
                          ? 'bg-gradient-to-br from-[#231B38]/88 via-[#19132A]/92 to-[#120E20]/95 border-white/12'
                          : 'bg-gradient-to-br from-[#3D1D7A]/88 via-[#21143E]/92 to-[#140E26]/96 border-[#C89EFF]/28'
                      }`}
                    >
                      {/* Subtle soft inner top-left highlight for clean glass feel */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.11] via-transparent to-black/25"
                      />

                      {/* Centered bold letter avatar */}
                      <span
                        className={`relative z-10 font-display font-bold text-2xl sm:text-[26px] md:text-2xl lg:text-[28px] leading-none select-none transition-transform duration-200 ease-out -translate-y-2 md:translate-y-0 md:group-hover:-translate-y-2 md:group-hover:scale-95 ${
                          member.comingSoon
                            ? 'text-[#DFC4FF]/80'
                            : 'text-white drop-shadow-[0_2px_10px_rgba(149,83,255,0.45)]'
                        }`}
                      >
                        {member.letter}
                      </span>

                      {/* Smooth hover overlay revealing name (or Coming Soon for C boxes) */}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#0D0A17]/95 via-[#0D0A17]/80 to-transparent px-2 pb-1.5 pt-4 opacity-100 md:opacity-0 md:translate-y-1.5 md:group-hover:opacity-100 md:group-hover:translate-y-0 md:group-focus-visible:opacity-100 md:group-focus-visible:translate-y-0 transition-[opacity,transform] duration-200 ease-out text-center">
                        <div className="font-display font-bold text-[10px] lg:text-[11px] leading-tight text-white truncate">
                          {member.name}
                        </div>
                        {!member.comingSoon && (
                          <div className="text-[8.5px] lg:text-[9px] leading-tight text-[#DFC4FF] truncate">
                            {member.shortRole}
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Bottom Overlay Content: Lightweight Frosted Glass Pill, Dark Card & Two White Cards (zero backdrop-blur for silky mobile FPS) */}
            <div className="relative z-10 pt-10 sm:pt-12 lg:pt-8 p-4 sm:p-7 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-5 items-end">
              {/* Left Lockup with frosted purple pill + frosted dark glass card */}
              <div className="lg:col-span-4 flex flex-col items-start min-w-0">
                <span className="inline-block rounded-full bg-[#9553FF]/82 border border-white/30 text-white text-[11px] sm:text-xs font-medium px-4 sm:px-5 py-1.5 mb-2 shadow-[0_6px_18px_rgba(16,10,32,0.28),inset_0_1px_0_rgba(255,255,255,0.34)]">
                  Why Choose Us
                </span>
                <div className="rounded-[18px] sm:rounded-[20px] bg-[#121216]/76 bg-gradient-to-b from-white/[0.08] via-white/[0.02] to-transparent border border-white/20 px-5 py-3.5 sm:px-6 sm:py-4 shadow-[0_14px_32px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.22)] max-w-full">
                  <h2 className="font-display font-bold uppercase tracking-tight leading-[1.08] text-xl sm:text-3xl lg:text-[32px] text-white">
                    BUILT FOR
                    <br />
                    REAL SPEED
                  </h2>
                </div>
              </div>

              {/* Lightweight Frosted White Glass Card 1: Real Humans, 24/7 */}
              <div className="lg:col-span-4 w-full max-w-full rounded-[20px] sm:rounded-[22px] bg-white/[0.84] hover:bg-white/[0.88] border border-white/65 p-4 sm:p-6 text-[#141414] shadow-[0_14px_34px_rgba(16,10,32,0.22),inset_0_1px_0_rgba(255,255,255,0.9)] transition-[transform,background-color,border-color] duration-200 ease-out hover:-translate-y-0.5">
                <div className="flex items-start gap-3 sm:gap-3.5">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#141414]/[0.07] border border-[#141414]/[0.07] flex items-center justify-center shrink-0 mt-0.5">
                    <Users className="w-4 h-4 sm:w-5 sm:h-5 text-[#141414]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display font-bold text-[15px] sm:text-lg text-[#141414]">
                      Real Humans, 24/7
                    </h3>
                    <p className="mt-1 sm:mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#2A2A32]">
                      No endless robot replies or copy-paste tickets. Talk
                      straight to friendly techs who play games, write code, and
                      get your server sorted fast.
                    </p>
                  </div>
                </div>
              </div>

              {/* Lightweight Frosted White Glass Card 2: Upgrade In Seconds */}
              <div className="lg:col-span-4 w-full max-w-full rounded-[20px] sm:rounded-[22px] bg-white/[0.84] hover:bg-white/[0.88] border border-white/65 p-4 sm:p-6 text-[#141414] shadow-[0_14px_34px_rgba(16,10,32,0.22),inset_0_1px_0_rgba(255,255,255,0.9)] transition-[transform,background-color,border-color] duration-200 ease-out hover:-translate-y-0.5">
                <div className="flex items-start gap-3 sm:gap-3.5">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#141414]/[0.07] border border-[#141414]/[0.07] flex items-center justify-center shrink-0 mt-0.5">
                    <SlidersHorizontal className="w-4 h-4 sm:w-5 sm:h-5 text-[#141414]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display font-bold text-[15px] sm:text-lg text-[#141414]">
                      Upgrade In Seconds
                    </h3>
                    <p className="mt-1 sm:mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#2A2A32]">
                      Adding a huge modpack or seeing a sudden traffic jump?
                      Bump up your RAM, CPU, or storage right from your
                      dashboard without losing a single file.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </AdvantagesOrganicClipFrame>
        </motion.div>
      </div>

      {/* Lightweight Team Member Profile Modal (zero heavy blur for smooth mobile performance) */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            onClick={() => setSelectedMember(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="team-modal-name"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#09090D]/80"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[430px] rounded-[24px] bg-[#16161C] border border-white/15 shadow-[0_24px_64px_rgba(0,0,0,0.65)] overflow-hidden text-white"
            >
              {/* Soft purple header accent */}
              <div className="relative h-24 bg-gradient-to-r from-[#8237FF]/45 via-[#9553FF]/30 to-[#F3DEC8]/20 border-b border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setSelectedMember(null)}
                  aria-label="Close profile popup"
                  className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#121216]/80 hover:bg-[#1E1E26] border border-white/15 text-white/80 hover:text-white flex items-center justify-center transition-colors duration-150 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Profile Content */}
              <div className="px-6 pb-6 -mt-11 relative">
                <div className="flex items-end gap-4">
                  <div
                    className={`relative w-20 h-20 rounded-[18px] overflow-hidden ring-4 ring-[#16161C] shadow-lg shrink-0 flex items-center justify-center border ${
                      selectedMember.comingSoon
                        ? 'bg-gradient-to-br from-[#261F3B] via-[#1B162C] to-[#13101F] border-white/15'
                        : 'bg-gradient-to-br from-[#642CD0] via-[#2D1859] to-[#161028] border-[#C9A0FF]/35'
                    }`}
                  >
                    <span
                      className={`font-display font-bold text-3xl leading-none select-none ${
                        selectedMember.comingSoon
                          ? 'text-[#DFC4FF]/85'
                          : 'text-white'
                      }`}
                    >
                      {selectedMember.letter}
                    </span>
                  </div>
                  <div className="min-w-0 pb-0.5">
                    <h3
                      id="team-modal-name"
                      className="font-display font-bold text-xl text-white leading-tight"
                    >
                      {selectedMember.name}
                    </h3>
                    {selectedMember.role && (
                      <p className="mt-1 text-xs font-semibold text-[#B987FF] leading-snug">
                        {selectedMember.role}
                      </p>
                    )}
                  </div>
                </div>

                <p className="mt-4 text-[13.5px] leading-relaxed text-white/78">
                  {selectedMember.bio}
                </p>

                {selectedMember.focus.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {selectedMember.focus.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg bg-white/[0.06] border border-white/[0.09] px-2.5 py-1 text-[11px] font-medium text-white/80"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-5 pt-4 border-t border-white/[0.08] flex justify-end">
                  <button
                    type="button"
                    onClick={() => setSelectedMember(null)}
                    className="rounded-full bg-[#9553FF] hover:bg-[#A66BFF] text-white font-semibold text-xs px-5 py-2 transition-colors duration-150 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

