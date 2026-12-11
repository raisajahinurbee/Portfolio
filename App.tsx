/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CvModal } from './components/CvModal';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LanguagesSection } from './components/LanguagesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProjectModal } from './components/ProjectModal';
import { VisionSection } from './components/VisionSection';
import type { PortfolioCategory } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<PortfolioCategory | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ExpertiseSection />
        <PortfolioSection onSelectProject={setSelectedProject} />
        <EducationSection />
        <LanguagesSection />
        <VisionSection />
        <ContactSection onOpenCv={() => setCvModalOpen(true)} />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <CvModal
        open={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
      />
    </div>
  );
}
