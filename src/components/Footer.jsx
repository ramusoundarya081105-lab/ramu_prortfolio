import React, { useState, useEffect } from 'react';
import { ArrowUp, Cpu, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { personal, contact } = portfolioData;
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 450);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="relative border-t border-white/10 bg-[#040914]/90 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl glass-panel border border-cyan-electric/30 flex items-center justify-center text-cyan-electric">
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <p className="font-heading font-semibold text-sm text-slate-premium">
                {personal.name}
              </p>
              <p className="text-xs text-slate-silver">
                {personal.mainTitle} • {personal.expectedGraduation}
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-silver text-center">
            Built with React, Tailwind CSS, Framer Motion &amp; Three.js.
          </p>

          <div className="flex items-center gap-3">
            <a
              href={personal.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-xl glass-panel text-slate-silver hover:text-cyan-electric transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personal.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-xl glass-panel text-slate-silver hover:text-cyan-electric transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${contact.email}`}
              aria-label="Email"
              className="p-2 rounded-xl glass-panel text-slate-silver hover:text-cyan-electric transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            {contact.phone && (
              <a
                href={`tel:${contact.phone}`}
                aria-label="Phone"
                className="p-2 rounded-xl glass-panel text-slate-silver hover:text-cyan-electric transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </footer>

      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 p-3 rounded-2xl glass-panel border border-cyan-electric/45 text-cyan-electric shadow-cyan-glow hover:bg-cyan-electric hover:text-navy-950 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-electric"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </>
  );
}
