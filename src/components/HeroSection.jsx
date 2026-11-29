import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  Github,
  Linkedin,
  Cpu,
  Cloud,
  Layers,
  Database,
  Radio,
  Code2,
  Terminal,
  GraduationCap,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const FLOATING_TECH_NODES = [
  {
    id: 'esp32',
    label: 'ESP32',
    sub: 'Microcontroller',
    icon: Cpu,
    position: 'top-3 -left-6 sm:-left-12',
    delay: 0,
    accent: 'text-cyan-electric border-cyan-electric/35',
  },
  {
    id: 'python',
    label: 'Python',
    sub: 'Backend & ETL',
    icon: Terminal,
    position: 'top-14 -right-5 sm:-right-12',
    delay: 0.6,
    accent: 'text-blue-400 border-blue-400/35',
  },
  {
    id: 'cloud',
    label: 'Cloud',
    sub: 'Infrastructure',
    icon: Cloud,
    position: 'top-[40%] -left-7 sm:-left-16',
    delay: 1.2,
    accent: 'text-cyan-electric border-cyan-electric/35',
  },
  {
    id: 'fullstack',
    label: 'Full Stack',
    sub: 'Web Systems',
    icon: Layers,
    position: 'top-[42%] -right-7 sm:-right-16',
    delay: 0.9,
    accent: 'text-purple-400 border-purple-400/35',
  },
  {
    id: 'database',
    label: 'Database',
    sub: 'SQL / SQLite',
    icon: Database,
    position: 'bottom-28 -left-5 sm:-left-12',
    delay: 1.5,
    accent: 'text-blue-400 border-blue-400/35',
  },
  {
    id: 'sensor',
    label: 'IoT Sensors',
    sub: 'Telemetry',
    icon: Radio,
    position: 'bottom-32 -right-5 sm:-right-12',
    delay: 0.4,
    accent: 'text-cyan-electric border-cyan-electric/35',
  },
  {
    id: 'javascript',
    label: 'JavaScript',
    sub: 'Interactive UI',
    icon: Code2,
    position: '-top-5 left-1/2 -translate-x-1/2',
    delay: 1.8,
    accent: 'text-purple-400 border-purple-400/35',
  },
];

export default function HeroSection({ prefersReducedMotion }) {
  const { personal } = portfolioData;
  const [roleIndex, setRoleIndex] = useState(0);
  const [photoError, setPhotoError] = useState(false);
  const [resumeNotice, setResumeNotice] = useState(null);
  const portraitContainerRef = useRef(null);

  // Rotating professional title animation
  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personal.rotatingRoles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [personal.rotatingRoles.length, prefersReducedMotion]);

  // Subtle desktop mouse parallax around portrait
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 90, damping: 20 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);
  const floatOffsetX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const floatOffsetY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !portraitContainerRef.current) return;
    if (window.innerWidth < 1024) return;
    const rect = portraitContainerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleResumeDownload = async () => {
    try {
      const response = await fetch(personal.resumePath, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && !contentType.includes('text/html')) {
        const link = document.createElement('a');
        link.href = personal.resumePath;
        link.download = 'RAMU_SOUNDARYA_R_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        link.remove();
        setResumeNotice({
          type: 'success',
          message: 'Resume download started.',
        });
      } else {
        setResumeNotice({
          type: 'info',
          message:
            'Resume PDF placeholder: place your file at public/resume.pdf to enable instant downloads.',
        });
      }
    } catch {
      setResumeNotice({
        type: 'info',
        message:
          'Resume PDF placeholder: place your file at public/resume.pdf to enable instant downloads.',
      });
    }
    setTimeout(() => setResumeNotice(null), 5500);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 sm:pt-28 sm:pb-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT SIDE — PROFESSIONAL INTRODUCTION */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 xl:col-span-6 order-2 lg:order-1 space-y-6"
          >
            {/* Subtle Engineering Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-pill text-xs sm:text-sm text-cyan-electric font-mono tracking-wide">
              <span className="w-2 h-2 rounded-full bg-cyan-electric animate-pulse" />
              <span>B.E. CSE • Class of {personal.expectedGraduation}</span>
            </div>

            {/* Main Identity Heading */}
            <div className="space-y-3">
              <p className="text-base sm:text-lg font-medium text-slate-silver tracking-wide">
                {personal.greeting}
              </p>
              <h1 className="font-heading text-4xl sm:text-5xl xl:text-[3.4rem] font-bold tracking-tight leading-[1.08] text-gradient-cyan">
                {personal.name}
              </h1>
              <h2 className="font-heading text-xl sm:text-2xl font-semibold text-slate-premium">
                {personal.mainTitle}
              </h2>
              <p className="text-sm sm:text-base font-medium text-cyan-electric/90 tracking-wide">
                {personal.subtitle}
              </p>
            </div>

            {/* Smooth Animated Rotating Role */}
            <div className="flex items-center gap-3 py-1">
              <span className="text-xs font-mono uppercase tracking-widest text-slate-silver">
                Focus:
              </span>
              <div className="relative h-8 overflow-hidden flex items-center min-w-[240px]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={personal.rotatingRoles[roleIndex]}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? {} : { opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="inline-flex items-center px-3 py-1 rounded-lg bg-royal-blue/15 border border-royal-blue/35 text-sm font-medium text-cyan-electric"
                  >
                    {personal.rotatingRoles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Professional Introduction */}
            <p className="text-base sm:text-[1.05rem] leading-relaxed text-slate-silver max-w-xl">
              {personal.introduction}
            </p>

            {/* Three Premium Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-medium text-sm sm:text-base text-navy-950 bg-gradient-to-r from-cyan-electric to-blue-400 hover:from-cyan-300 hover:to-blue-300 shadow-cyan-glow transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-electric"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={handleResumeDownload}
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-xl font-medium text-sm sm:text-base text-slate-premium glass-panel border border-cyan-electric/30 hover:border-cyan-electric/70 hover:bg-cyan-electric/10 transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-electric"
              >
                <Download className="w-4 h-4 text-cyan-electric" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-medium text-sm sm:text-base text-slate-silver hover:text-slate-premium glass-panel border border-white/10 hover:border-white/25 transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-electric"
              >
                <Mail className="w-4 h-4 text-royal-blue" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Resume Feedback Banner */}
            <AnimatePresence>
              {resumeNotice && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  role="status"
                  className="flex items-start gap-2.5 p-3 rounded-xl glass-panel border border-cyan-electric/30 text-xs sm:text-sm text-slate-premium max-w-xl"
                >
                  {resumeNotice.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-cyan-electric shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-cyan-electric shrink-0 mt-0.5" />
                  )}
                  <span>{resumeNotice.message}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Social Links & Education Quick Strip */}
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3">
                <a
                  href={personal.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  title={
                    personal.social.githubIsPlaceholder
                      ? 'Edit GitHub URL in src/data/portfolioData.js'
                      : 'GitHub Profile'
                  }
                  className="p-2.5 rounded-xl glass-panel border border-white/10 hover:border-cyan-electric/50 text-slate-silver hover:text-cyan-electric transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-electric"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={personal.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  title={
                    personal.social.linkedinIsPlaceholder
                      ? 'Edit LinkedIn URL in src/data/portfolioData.js'
                      : 'LinkedIn Profile'
                  }
                  className="p-2.5 rounded-xl glass-panel border border-white/10 hover:border-cyan-electric/50 text-slate-silver hover:text-cyan-electric transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-electric"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>

              <div className="h-5 w-px bg-white/15 hidden sm:block" />

              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-silver">
                <GraduationCap className="w-4 h-4 text-cyan-electric shrink-0" />
                <span>Mount Zion College of Engineering &amp; Technology, Pudukkottai</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE — PREMIUM GLASS VERTICAL PORTRAIT + FLOATING TECH ELEMENTS */}
          <motion.div
            ref={portraitContainerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 xl:col-span-6 order-1 lg:order-2 flex flex-col items-center justify-center relative py-6 sm:py-8"
          >
            {/* Ambient Layered Blue/Cyan Backlight */}
            <div
              aria-hidden="true"
              className="absolute w-72 h-96 sm:w-96 sm:h-[460px] rounded-full bg-gradient-to-tr from-royal-blue/25 via-cyan-electric/15 to-soft-purple/20 blur-3xl -z-10"
            />

            {/* Outer Portrait Stage */}
            <motion.div
              style={
                prefersReducedMotion
                  ? {}
                  : { rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 1100 }
              }
              className="relative w-full max-w-[320px] sm:max-w-[375px] md:max-w-[400px]"
            >
              {/* Animated SVG Circuit Connections around the outer frame (never over face) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 460 560"
                className="hidden sm:block absolute -inset-12 w-[calc(100%+6rem)] h-[calc(100%+6rem)] pointer-events-none -z-10"
                fill="none"
              >
                {/* Left and Right PCB traces */}
                <path
                  d="M 48 95 H 18 V 240 H 48"
                  stroke="rgba(0, 229, 255, 0.35)"
                  strokeWidth="1.25"
                />
                <path
                  d="M 412 120 H 442 V 270 H 412"
                  stroke="rgba(37, 99, 235, 0.45)"
                  strokeWidth="1.25"
                />
                <path
                  d="M 48 370 H 22 V 455 H 70"
                  stroke="rgba(139, 92, 246, 0.38)"
                  strokeWidth="1.25"
                />
                <path
                  d="M 412 355 H 440 V 455 H 390"
                  stroke="rgba(0, 229, 255, 0.35)"
                  strokeWidth="1.25"
                />
                {/* Animated glowing pulse paths */}
                {!prefersReducedMotion && (
                  <>
                    <motion.path
                      d="M 48 95 H 18 V 240 H 48"
                      stroke="#00E5FF"
                      strokeWidth="1.8"
                      strokeDasharray="16 140"
                      animate={{ strokeDashoffset: [0, -156] }}
                      transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
                    />
                    <motion.path
                      d="M 412 120 H 442 V 270 H 412"
                      stroke="#60A5FA"
                      strokeWidth="1.8"
                      strokeDasharray="16 140"
                      animate={{ strokeDashoffset: [0, 156] }}
                      transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                    />
                  </>
                )}
                {/* Circuit nodes */}
                <circle cx="18" cy="170" r="3" fill="#00E5FF" opacity="0.7" />
                <circle cx="442" cy="195" r="3" fill="#2563EB" opacity="0.8" />
                <circle cx="22" cy="415" r="3" fill="#8B5CF6" opacity="0.75" />
                <circle cx="440" cy="405" r="3" fill="#00E5FF" opacity="0.75" />
              </svg>

              {/* Layered Back Glass Depth Card */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-cyan-electric/15 via-white/[0.03] to-royal-blue/20 backdrop-blur-md border border-white/15 shadow-2xl -z-10"
              />

              {/* Outer Glass Frame with Slow Border Light Reflection */}
              <div className="relative p-2.5 sm:p-3 rounded-[1.75rem] glass-panel border border-cyan-electric/35 shadow-[0_24px_60px_-15px_rgba(0,10,30,0.85)] overflow-hidden">
                {/* Slow light reflection ONLY on outer bezel border */}
                {!prefersReducedMotion && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 overflow-hidden rounded-[1.75rem]"
                  >
                    <div className="glass-reflection-sweep w-1/3 h-[180%] -top-1/2 bg-gradient-to-r from-transparent via-cyan-electric/20 to-transparent" />
                  </div>
                )}

                {/* Minimal Holographic Corner Accents */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2 left-2 w-5 h-5 border-t-2 border-l-2 border-cyan-electric/75 rounded-tl-xl"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2 right-2 w-5 h-5 border-t-2 border-r-2 border-cyan-electric/75 rounded-tr-xl"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 left-2 w-5 h-5 border-b-2 border-l-2 border-blue-400/75 rounded-bl-xl"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 right-2 w-5 h-5 border-b-2 border-r-2 border-blue-400/75 rounded-br-xl"
                />

                {/* Clean 4:5 Portrait Container — Zero blur/filters/animations over face */}
                <div className="relative aspect-[4/5] w-full rounded-[1.3rem] overflow-hidden bg-navy-900 border border-white/15">
                  {!photoError ? (
                    <img
                      src={personal.profilePhoto}
                      alt={`${personal.name} — ${personal.mainTitle}`}
                      onError={() => setPhotoError(true)}
                      className="w-full h-full object-cover object-top select-none"
                      loading="eager"
                      decoding="async"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-navy-900/90 border border-dashed border-cyan-electric/35">
                      <Cpu className="w-10 h-10 text-cyan-electric mb-3" />
                      <p className="font-heading text-base font-semibold text-slate-premium">
                        Profile Photograph Placeholder
                      </p>
                      <p className="text-xs text-slate-silver mt-2">
                        Place your original portrait at{' '}
                        <code className="text-cyan-electric">public/images/profile.jpg</code>
                      </p>
                    </div>
                  )}

                  {/* Subtle bottom gradient ONLY in lower 22% so identity card stays crisp */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050B18]/85 via-[#050B18]/30 to-transparent"
                  />
                </div>
              </div>

              {/* FLOATING PROFESSIONAL IDENTITY CARD (Near bottom of portrait) */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="relative sm:absolute -bottom-6 sm:-bottom-8 left-1/2 -translate-x-1/2 w-[92%] sm:w-[88%] z-20"
              >
                <div className="px-4 py-3 rounded-2xl glass-panel border border-cyan-electric/35 shadow-glass backdrop-blur-xl">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-heading font-bold text-sm sm:text-[0.95rem] tracking-wide text-slate-premium">
                        {personal.identityCard.name}
                      </p>
                      <p className="text-xs font-medium text-cyan-electric mt-0.5">
                        {personal.identityCard.title}
                      </p>
                    </div>
                    <span className="px-2 py-0.5 rounded-md bg-royal-blue/25 border border-royal-blue/40 text-[10px] font-mono text-blue-200 shrink-0">
                      {personal.expectedGraduation}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-silver mt-1.5">
                    {personal.identityCard.degree}
                  </p>
                  <p className="text-[11px] font-mono text-slate-silver/90 mt-0.5">
                    {personal.identityCard.focus}
                  </p>

                  {/* Optional Availability Indicator — only rendered when confirmed in portfolioData.js */}
                  {personal.availability.show && (
                    <div className="mt-2 pt-2 border-t border-white/10 flex items-center gap-2 text-[11px] text-emerald-300">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>{personal.availability.text}</span>
                    </div>
                  )}
                </div>
              </motion.div>

              {/* FLOATING TECHNOLOGY CARDS AROUND PORTRAIT (Desktop & Tablet) */}
              {FLOATING_TECH_NODES.map((node) => {
                const Icon = node.icon;
                return (
                  <motion.div
                    key={node.id}
                    style={
                      prefersReducedMotion
                        ? {}
                        : { x: floatOffsetX, y: floatOffsetY }
                    }
                    animate={
                      prefersReducedMotion
                        ? {}
                        : { y: [0, -6, 0] }
                    }
                    transition={{
                      duration: 4.5,
                      delay: node.delay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className={`hidden md:flex items-center gap-2 px-3 py-2 rounded-xl glass-panel border ${node.accent} shadow-glass absolute ${node.position} z-10 pointer-events-auto`}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <div className="leading-tight">
                      <span className="block text-[11px] font-heading font-semibold text-slate-premium whitespace-nowrap">
                        {node.label}
                      </span>
                      <span className="block text-[9px] font-mono text-slate-silver whitespace-nowrap">
                        {node.sub}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Mobile compact tech strip so floating nodes never clutter small screens */}
            <div className="md:hidden mt-10 flex flex-wrap justify-center gap-2 max-w-sm">
              {FLOATING_TECH_NODES.map((node) => {
                const Icon = node.icon;
                return (
                  <div
                    key={node.id}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg glass-panel border border-cyan-electric/25 text-xs text-slate-premium"
                  >
                    <Icon className="w-3.5 h-3.5 text-cyan-electric" aria-hidden="true" />
                    <span>{node.label}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
