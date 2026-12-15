/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { CinemaAtmosphere } from './components/CinemaAtmosphere';
import { ContactSection } from './components/ContactSection';
import { CursorGlow } from './components/CursorGlow';
import { FilmstripReel } from './components/FilmstripReel';
import { FloatingDeck3D } from './components/FloatingDeck3D';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { Preloader } from './components/Preloader';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';
import { SkillsSection } from './components/SkillsSection';
import { VerticalFilmReelScroll } from './components/VerticalFilmReelScroll';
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
      <div className="relative min-h-screen overflow-x-clip bg-[#080808] text-[#F5F2EC]">
        <CinemaAtmosphere />
        <Preloader />
        <CursorGlow />
        <Navbar />
        <VerticalFilmReelScroll />

        <main className="relative z-10">
          <div className="relative z-10">
            <HeroSection onPlayShowreel={(project) => setActiveProject(project)} />
            <FloatingDeck3D onSelectProject={(project) => setActiveProject(project)} />
            <FilmstripReel onSelectProject={(project) => setActiveProject(project)} />
            <PortfolioSection onSelectProject={(project) => setActiveProject(project)} />
            <AboutSection />
            <ServicesSection onSelectService={handleSelectService} />
            <SkillsSection />
            <ProcessSection />
            <ContactSection preselectedService={selectedService} />
          </div>
        </main>

        <Footer />

        <VideoModal project={activeProject} onClose={() => setActiveProject(null)} />
      </div>
    </MotionConfig>
  );
}
