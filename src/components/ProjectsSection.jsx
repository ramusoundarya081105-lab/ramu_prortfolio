import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FolderGit2,
  Github,
  ExternalLink,
  Eye,
  X,
  CheckCircle2,
  Cpu,
  Image as ImageIcon,
  Award,
  Layers,
  AlertTriangle,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

function ProjectImage({ src, alt, placeholderLabel, fit = 'cover', position = 'object-top' }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-5 text-center bg-gradient-to-br from-navy-900 via-navy-850 to-navy-950 border-b border-white/10">
        <div className="w-11 h-11 rounded-2xl bg-cyan-electric/10 border border-cyan-electric/30 flex items-center justify-center text-cyan-electric mb-2.5">
          <ImageIcon className="w-5 h-5" aria-hidden="true" />
        </div>
        <span className="text-xs font-heading font-medium text-slate-premium">
          Project Photo Placeholder
        </span>
        <span className="text-[11px] font-mono text-slate-silver mt-1 max-w-[240px] break-all">
          {placeholderLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      loading="lazy"
      decoding="async"
      className={`w-full h-full ${
        fit === 'contain' ? 'object-contain bg-navy-950' : `object-cover ${position}`
      } transition-transform duration-500 group-hover:scale-105`}
    />
  );
}

export default function ProjectsSection({ prefersReducedMotion }) {
  const [selectedCategory, setSelectedCategory] = useState('All Projects');
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All Projects') return portfolioData.projects;
    return portfolioData.projects.filter((project) =>
      project.categories.includes(selectedCategory)
    );
  }, [selectedCategory]);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-mono uppercase tracking-widest text-cyan-electric mb-4">
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>Featured Projects</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-premium tracking-tight">
              IoT, Embedded &amp; Full Stack Engineering Work
            </h2>
            <p className="text-slate-silver mt-3 text-base">
              Real-world hardware prototypes, telemetry pipelines, and web applications.
              Ongoing projects and unverified repository links are clearly labeled.
            </p>
          </div>

          {/* Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {portfolioData.projectCategories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-electric ${
                    isSelected
                      ? 'bg-cyan-electric text-navy-950 font-semibold shadow-cyan-glow'
                      : 'glass-panel text-slate-silver hover:text-slate-premium border border-white/10 hover:border-cyan-electric/35'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? {} : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                whileHover={
                  prefersReducedMotion ? {} : { y: -5, transition: { duration: 0.25 } }
                }
                className="group relative rounded-3xl glass-panel glass-panel-hover overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Project Photo / Clean Placeholder */}
                  <div className="relative h-52 w-full overflow-hidden bg-navy-950">
                    <ProjectImage
                      src={project.image}
                      alt={project.title}
                      placeholderLabel={project.imagePlaceholderLabel}
                      fit={project.imageFit || 'cover'}
                      position={project.imagePosition || 'object-top'}
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-1 rounded-lg bg-[#050B18]/85 backdrop-blur-md border border-cyan-electric/35 text-[11px] font-mono text-cyan-electric">
                        {project.status}
                      </span>
                    </div>
                    {project.badge && (
                      <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-400/15 backdrop-blur-md border border-amber-300/45 text-[11px] font-medium text-amber-200">
                        <Award className="w-3.5 h-3.5 text-amber-300" />
                        <span>{project.badge}</span>
                      </div>
                    )}
                  </div>

                  {/* Body */}
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="font-heading font-semibold text-lg sm:text-xl text-slate-premium group-hover:text-cyan-electric transition-colors leading-snug">
                        {project.title}
                      </h3>
                      <p className="text-sm text-slate-silver leading-relaxed mt-2">
                        {project.shortDescription}
                      </p>
                    </div>

                    {/* Key Features preview */}
                    <ul className="space-y-1.5">
                      {project.features.slice(0, 3).map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs text-slate-premium/85"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-electric shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-[11px] font-mono text-slate-silver"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="px-6 pb-6 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-cyan-electric/15 border border-cyan-electric/35 hover:bg-cyan-electric hover:text-navy-950 text-cyan-electric text-xs sm:text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-electric"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View Project Details</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={
                        project.githubIsPlaceholder
                          ? 'Placeholder GitHub link — update in portfolioData.js'
                          : 'View GitHub Repository'
                      }
                      aria-label={`GitHub repository for ${project.title}`}
                      className="p-2 rounded-xl bg-white/[0.04] border border-white/10 hover:border-cyan-electric/45 text-slate-silver hover:text-cyan-electric transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    {project.liveDemoUrl ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Live demo for ${project.title}`}
                        className="p-2 rounded-xl bg-white/[0.04] border border-white/10 hover:border-cyan-electric/45 text-slate-silver hover:text-cyan-electric transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    ) : (
                      <span
                        title="Live demo not configured yet — add liveDemoUrl in portfolioData.js"
                        className="p-2 rounded-xl bg-white/[0.02] border border-white/5 text-slate-silver/35 cursor-not-allowed"
                        aria-label="Live demo unavailable"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Expanded Project Details Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 bg-[#020612]/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? {} : { opacity: 0, scale: 0.96, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-3xl glass-panel border border-cyan-electric/35 overflow-hidden max-h-[90vh] flex flex-col"
            >
              {/* Modal Top Image */}
              <div className="relative h-64 sm:h-80 w-full bg-navy-950 shrink-0">
                <ProjectImage
                  src={activeProject.image}
                  alt={activeProject.title}
                  placeholderLabel={activeProject.imagePlaceholderLabel}
                  fit="contain"
                />
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="absolute top-4 right-4 p-2 rounded-xl bg-[#050B18]/80 border border-white/20 text-slate-premium hover:text-cyan-electric transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="px-2.5 py-1 rounded-lg bg-cyan-electric/15 border border-cyan-electric/35 text-xs font-mono text-cyan-electric">
                      {activeProject.status}
                    </span>
                    {activeProject.categories.map((cat) => (
                      <span
                        key={cat}
                        className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-silver"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                  <h3
                    id="project-modal-title"
                    className="font-heading text-2xl sm:text-3xl font-bold text-slate-premium"
                  >
                    {activeProject.title}
                  </h3>
                </div>

                {/* Overview */}
                <div className="space-y-2">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-cyan-electric">
                    Project Overview
                  </h4>
                  <p className="text-sm sm:text-base text-slate-silver leading-relaxed">
                    {activeProject.overview}
                  </p>
                </div>

                {/* System Architecture */}
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-cyan-electric/20 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-electric">
                    <Layers className="w-4 h-4" />
                    <span>System Architecture</span>
                  </div>
                  <p className="text-sm font-mono text-slate-premium/90 leading-relaxed">
                    {activeProject.architecture}
                  </p>
                </div>

                {/* Features & Challenges */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-mono uppercase tracking-widest text-cyan-electric">
                      Key Features
                    </h4>
                    <ul className="space-y-2">
                      {activeProject.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-sm text-slate-premium/90"
                        >
                          <CheckCircle2 className="w-4 h-4 text-cyan-electric shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2.5">
                    <h4 className="text-xs font-mono uppercase tracking-widest text-blue-400">
                      Engineering Challenges
                    </h4>
                    <p className="text-sm text-slate-silver leading-relaxed">
                      {activeProject.challenges}
                    </p>
                  </div>
                </div>

                {/* Technologies */}
                <div className="space-y-2.5">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-cyan-electric flex items-center gap-2">
                    <Cpu className="w-4 h-4" />
                    <span>Technologies Used</span>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs sm:text-sm font-mono text-slate-premium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Modal Footer Links */}
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass-panel border border-cyan-electric/35 hover:border-cyan-electric text-sm font-medium text-slate-premium hover:text-cyan-electric transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>
                        {activeProject.githubIsPlaceholder
                          ? 'GitHub Link (Placeholder)'
                          : 'View Source on GitHub'}
                      </span>
                    </a>
                    {activeProject.liveDemoUrl && (
                      <a
                        href={activeProject.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-electric text-navy-950 font-semibold text-sm"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                  {activeProject.githubIsPlaceholder && (
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-silver">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-300" />
                      <span>Editable URL in portfolioData.js</span>
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
