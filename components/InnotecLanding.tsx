'use client';

import React, { useState } from 'react';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import AdvantagesSection from './AdvantagesSection';
import ServicesSection from './ServicesSection';
import ClientsSection from './ClientsSection';
import WorkShowcaseSection, { type CaseStudy } from './WorkShowcaseSection';
import TestimonialsSection from './TestimonialsSection';
import WhyCollaborateSection from './WhyCollaborateSection';
import FaqSection from './FaqSection';
import FooterSection from './FooterSection';
import { ConsultationModal, CaseStudyModal } from './InteractiveModals';

export default function InnotecLanding() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState('');
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  const handleOpenModal = (topic = '') => {
    setModalTopic(topic);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-[#121214] text-white">
      <Navbar onOpenModal={handleOpenModal} />

      <main className="w-full max-w-full overflow-x-hidden">
        <HeroSection onOpenModal={handleOpenModal} />
        <AdvantagesSection />
        <ServicesSection onOpenModal={handleOpenModal} />
        <ClientsSection />
        <WorkShowcaseSection onSelectCaseStudy={setSelectedStudy} />
        <TestimonialsSection />
        <WhyCollaborateSection />
        <FaqSection />
      </main>

      <FooterSection onOpenModal={handleOpenModal} />

      <ConsultationModal
        isOpen={modalOpen}
        initialTopic={modalTopic}
        onClose={() => setModalOpen(false)}
      />

      <CaseStudyModal
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
        onStartSimilar={handleOpenModal}
      />
    </div>
  );
}
