/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeSection } from './components/ResumeSection';
import { SkillsSection } from './components/SkillsSection';
import { PROFILE_DATA } from './data/portfolioData';
import { ContactLinksState, triggerResumeDownload } from './utils/generateResumePdf';

const SECTION_IDS = ['home', 'about', 'education', 'skills', 'projects', 'resume', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [contactLinks, setContactLinks] = useState<ContactLinksState>({
    email: PROFILE_DATA.email,
    githubUrl: PROFILE_DATA.githubUrl,
    githubHandle: PROFILE_DATA.githubHandle,
    linkedinUrl: PROFILE_DATA.linkedinUrl,
    linkedinHandle: PROFILE_DATA.linkedinHandle,
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0,
      }
    );

    for (const id of SECTION_IDS) {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    }

    return () => observer.disconnect();
  }, []);

  const handleDownloadResume = (customUrl?: string | null, customName?: string | null) => {
    triggerResumeDownload(customUrl, customName, contactLinks);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#060914] text-slate-100 flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-violet-600 focus:text-white focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>

        <Navbar activeSection={activeSection} />

        <main id="main-content" className="flex-1">
          <HeroSection onDownloadResume={() => handleDownloadResume()} />
          <AboutSection />
          <EducationSection />
          <SkillsSection />
          <ProjectsSection />
          <ResumeSection
            contactLinks={contactLinks}
            onDownloadResume={handleDownloadResume}
          />
          <ContactSection
            contactLinks={contactLinks}
            onUpdateContactLinks={setContactLinks}
          />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
