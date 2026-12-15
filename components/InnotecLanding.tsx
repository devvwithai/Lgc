'use client';

import React from 'react';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import AdvantagesSection from './AdvantagesSection';
import ServicesSection from './ServicesSection';
import ClientsSection from './ClientsSection';
import WorkShowcaseSection from './WorkShowcaseSection';
import TestimonialsSection from './TestimonialsSection';
import WhyCollaborateSection from './WhyCollaborateSection';
import FaqSection from './FaqSection';
import FooterSection from './FooterSection';

export default function InnotecLanding() {
  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#121214] text-white">
      <Navbar />

      <main className="w-full max-w-full overflow-x-clip">
        <HeroSection />
        <AdvantagesSection />
        <ServicesSection />
        <ClientsSection />
        <WorkShowcaseSection />
        <TestimonialsSection />
        <WhyCollaborateSection />
        <FaqSection />
      </main>

      <FooterSection />
    </div>
  );
}
