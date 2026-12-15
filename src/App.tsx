/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CursorGlow } from './components/CursorGlow';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { Preloader } from './components/Preloader';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';
import { SkillsSection } from './components/SkillsSection';
import { VideoModal } from './components/VideoModal';
import { PortfolioProject } from './data/portfolioData';

export default function App() {
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const [selectedService, setSelectedService] = useState<string>('');

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const contactEl = document.querySelector('#contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080808] text-[#F5F5F5]">
        <Preloader />
        <CursorGlow />
        <Navbar />

        <main>
          <HeroSection onPlayShowreel={(project) => setActiveProject(project)} />
          <AboutSection />
          <ServicesSection onSelectService={handleSelectService} />
          <PortfolioSection onSelectProject={(project) => setActiveProject(project)} />
          <ProcessSection />
          <SkillsSection />
          <ContactSection preselectedService={selectedService} />
        </main>

        <Footer />

        <VideoModal project={activeProject} onClose={() => setActiveProject(null)} />
      </div>
    </MotionConfig>
  );
}
