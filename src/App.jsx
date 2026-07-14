import React, { useEffect } from 'react';
import ThemeToggle from './components/ThemeToggle';
import HeroCard from './components/HeroCard';
import SocialLinks from './components/SocialLinks';
import ProjectCard from './components/ProjectCard';
import SkillsCard from './components/SkillsCard';
import JourneyCard from './components/JourneyCard';
import CompetencyCard from './components/CompetencyCard';
import ContactForm from './components/ContactForm';

export default function App() {
  // Premium hover mouse-glow tracking effect (Framer bento-grid style)
  useEffect(() => {
    const handleMouseMove = (e) => {
      const cards = document.getElementsByClassName('bento-card');
      for (const card of cards) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden selection:bg-emerald-500/20 selection:text-emerald-500">
      
      {/* Decorative Blur Glow Blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div className="glow-blob w-[500px] h-[500px] -top-40 -left-40 bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full animate-blob-float" />
        <div className="glow-blob w-[600px] h-[600px] top-1/3 -right-60 bg-violet-500/10 dark:bg-violet-500/5 rounded-full animate-blob-float" style={{ animationDelay: '-3s' }} />
        <div className="glow-blob w-[450px] h-[450px] -bottom-20 left-1/4 bg-emerald-600/10 dark:bg-emerald-600/5 rounded-full animate-blob-float" style={{ animationDelay: '-6s' }} />
      </div>

      {/* Floating Navigation Header */}
      <header className="fixed top-0 inset-x-0 z-50 px-4 pt-4 pb-2 bg-gradient-to-b from-dark-bg via-dark-bg/85 to-transparent dark:from-dark-bg light:from-light-bg/80 backdrop-blur-md transition-colors duration-300" id="main-header">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-3.5 rounded-full border border-dark-border dark:border-dark-border light:border-light-border bg-white/5 dark:bg-zinc-950/40 light:bg-white/80 shadow-sm">
          <a href="#" className="flex items-center gap-2 group" id="nav-logo-link">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
            <span className="font-outfit font-extrabold text-md tracking-tight text-zinc-800 dark:text-white group-hover:text-emerald-500 transition-colors duration-300">
              fuad.kamil
            </span>
          </a>
          
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <a
              href="#contact-section"
              className="px-4 py-2 text-xs font-bold text-white dark:text-zinc-950 bg-zinc-900 dark:bg-white rounded-full border border-transparent transition-all duration-300 hover:scale-105 active:scale-95 shadow-sm hover:shadow-md cursor-pointer"
              id="nav-hire-btn"
            >
              Hire Me
            </a>
          </div>
        </div>
      </header>

      {/* Bento Grid Content Container */}
      <main className="max-w-6xl mx-auto px-4 pt-28 pb-16 relative z-10" id="main-content">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          
          {/* Hero Bio Card (Spans 2 cols on desktop/tablet) */}
          <HeroCard />

          {/* Social Connections Grid */}
          <SocialLinks />

          {/* Project 1: Ali Medresa (Spans 2 cols) */}
          <ProjectCard
            id="project-medresa"
            title="Ali Medresa"
            badge="Featured Project"
            tagline="Bilingual Educational Management Platform for Islamic Schools"
            stack={['MERN Stack', 'Zustand', 'Telegram API', 'jsPDF', 'Bilingual UI']}
            highlights={[
              '<strong>Role-Based Security:</strong> Custom authentication and tailored panels for Administrators and Teachers (Ustazs) to streamline data workflows.',
              '<strong>Automated Reporting:</strong> Integrated Telegram Bot pipeline allowing instant PDF student report card delivery to parents.',
              '<strong>Operational Automation:</strong> Alerts notifying staff of consecutive student absences and dropout risks.',
            ]}
            addressBar="medresa-five.vercel.app"
            liveLink="https://medresa-five.vercel.app"
            codeLink="https://github.com/fuad-kamil/medresa"
            screenshotPath="screenshots/medresa.png"
            gradientClass="bg-gradient-to-br from-emerald-500/10 to-teal-500/15"
            spanClass="col-span-1 md:col-span-2"
          />

          {/* Interactive Skills Card (Spans 1 col) */}
          <SkillsCard />

          {/* Project 2: ServiceHub (Spans 1 col) */}
          <ProjectCard
            id="project-servicehub"
            title="ServiceHub"
            badge="Active Platform"
            tagline="Bilingual Service Marketplace &amp; Price Discovery"
            stack={['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Bilingual Theme']}
            highlights={[
              '<strong>Bilingual theme localization:</strong> English/Amharic settings for Ethiopian markets.',
              '<strong>Dashboard controls:</strong> Specific client, supplier, and admin workspace environments.',
            ]}
            addressBar="servicehub.vercel.app"
            liveLink={null}
            codeLink={null}
            screenshotPath="screenshots/servicehub.png"
            gradientClass="bg-gradient-to-br from-blue-500/10 to-violet-500/15"
            spanClass="col-span-1"
          />

          {/* Project 3: Skill-share (Spans 1 col) */}
          <ProjectCard
            id="project-skillshare"
            title="Skill-share"
            badge="Exchange Platform"
            tagline="MERN Skill-Trading Platform for Communities"
            stack={['MERN Stack', 'Socket.io', 'React Hot Toast', 'Gamification']}
            highlights={[
              '<strong>Dynamic Chat:</strong> Coordinate trades with rooms that auto-lock to read-only on swap completion.',
              '<strong>Swapper Badges:</strong> Dynamic ranking tags calculated from user-submitted rating histories.',
            ]}
            addressBar="skillswap-exchange.vercel.app"
            liveLink={null}
            codeLink={null}
            screenshotPath="screenshots/skillshare.png"
            gradientClass="bg-gradient-to-br from-amber-500/10 to-orange-500/15"
            spanClass="col-span-1"
          />

          {/* Journey Timeline (Spans 1 col) */}
          <JourneyCard />

          {/* Competency Card (Spans 1 col) */}
          <CompetencyCard />

          {/* Contact Widget Form (Spans 2 cols) */}
          <ContactForm />

        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 max-w-6xl mx-auto border-t border-zinc-100 dark:border-zinc-800/80 px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left" id="main-footer">
        <p className="text-xs text-zinc-500 dark:text-zinc-500 font-medium">
          Designed &amp; Developed by Fuad Kamil. &copy; 2026. All Rights Reserved.
        </p>
        <p className="text-[10px] text-zinc-400 dark:text-zinc-600 font-semibold font-mono tracking-tight">
          Built with React, Tailwind CSS, and Vite.
        </p>
      </footer>
    </div>
  );
}
