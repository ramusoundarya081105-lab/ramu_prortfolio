import React, { useState, useEffect, Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ArchitectureStrip from './components/ArchitectureStrip';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import AchievementsSection from './components/AchievementsSection';
import EducationSection from './components/EducationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FallbackTechBackground from './components/FallbackTechBackground';
import { portfolioData } from './data/portfolioData';

const TechBackground3D = lazy(() => import('./components/TechBackground3D'));

class CanvasErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return <FallbackTechBackground />;
    }
    return this.props.children;
  }
}

function detectWebGLSupport() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [canRender3D, setCanRender3D] = useState(false);
  const [lowPowerMode, setLowPowerMode] = useState(false);

  // Detect reduced motion, WebGL capability, and constrained hardware
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setPrefersReducedMotion(mediaQuery.matches);
    updateMotion();
    mediaQuery.addEventListener('change', updateMotion);

    const webgl = detectWebGLSupport();
    const cores = navigator.hardwareConcurrency || 4;
    const isSmallViewport = window.innerWidth < 768;
    setLowPowerMode(cores <= 4 || isSmallViewport);
    setCanRender3D(webgl && !mediaQuery.matches);

    return () => mediaQuery.removeEventListener('change', updateMotion);
  }, []);

  // Track active section in viewport for sticky navbar indicator
  useEffect(() => {
    const sectionIds = portfolioData.navigation.map((n) => n.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen text-slate-premium selection:bg-cyan-electric/25 selection:text-cyan-electric">
      {/* Skip to main content link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-cyan-electric focus:text-navy-950 focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* 3D Interactive Background with WebGL/Reduced-Motion CSS Fallback */}
      {canRender3D && !prefersReducedMotion ? (
        <CanvasErrorBoundary>
          <Suspense fallback={<FallbackTechBackground />}>
            <TechBackground3D lowPower={lowPowerMode} />
          </Suspense>
        </CanvasErrorBoundary>
      ) : (
        <FallbackTechBackground />
      )}

      <Navbar activeSection={activeSection} />

      <main id="main-content" className="relative z-10">
        <HeroSection prefersReducedMotion={prefersReducedMotion} />
        <ArchitectureStrip prefersReducedMotion={prefersReducedMotion} />
        <AboutSection prefersReducedMotion={prefersReducedMotion} />
        <SkillsSection prefersReducedMotion={prefersReducedMotion} />
        <ProjectsSection prefersReducedMotion={prefersReducedMotion} />
        <ExperienceSection prefersReducedMotion={prefersReducedMotion} />
        <AchievementsSection prefersReducedMotion={prefersReducedMotion} />
        <EducationSection prefersReducedMotion={prefersReducedMotion} />
        <ContactSection prefersReducedMotion={prefersReducedMotion} />
      </main>

      <Footer />
    </div>
  );
}
