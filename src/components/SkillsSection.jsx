import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Cpu,
  Layout,
  Server,
  Database,
  Wrench,
  Cloud,
  CircuitBoard,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const ICON_MAP = {
  Code2,
  Cpu,
  Layout,
  Server,
  Database,
  Wrench,
  Cloud,
};

const ACCENT_STYLES = {
  cyan: {
    iconWrap: 'from-cyan-electric/20 to-cyan-electric/5 border-cyan-electric/35 text-cyan-electric',
    chipHover: 'hover:border-cyan-electric/45 hover:text-cyan-electric',
    glow: 'from-cyan-electric/15',
  },
  blue: {
    iconWrap: 'from-royal-blue/25 to-royal-blue/5 border-royal-blue/40 text-blue-400',
    chipHover: 'hover:border-blue-400/45 hover:text-blue-300',
    glow: 'from-royal-blue/15',
  },
  purple: {
    iconWrap: 'from-soft-purple/25 to-soft-purple/5 border-soft-purple/40 text-purple-400',
    chipHover: 'hover:border-purple-400/45 hover:text-purple-300',
    glow: 'from-soft-purple/15',
  },
};

export default function SkillsSection({ prefersReducedMotion }) {
  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-mono uppercase tracking-widest text-cyan-electric mb-4">
            <CircuitBoard className="w-3.5 h-3.5" />
            <span>Technical Skills</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-premium tracking-tight">
            Hardware-to-Cloud Engineering Stack
          </h2>
          <p className="text-slate-silver mt-3 text-base">
            Core languages, embedded platforms, web frameworks, data tooling, and cloud
            concepts I work with across academic and internship projects.
          </p>
        </motion.div>

        {/* Interactive Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {portfolioData.skillCategories.map((category, idx) => {
            const Icon = ICON_MAP[category.icon] || Code2;
            const style = ACCENT_STYLES[category.accent] || ACCENT_STYLES.cyan;

            return (
              <motion.article
                key={category.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className={`${category.span} group relative p-6 rounded-3xl glass-panel glass-panel-hover overflow-hidden`}
              >
                {/* Subtle corner glow */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full bg-gradient-to-br ${style.glow} to-transparent blur-2xl opacity-60 group-hover:opacity-100 transition-opacity`}
                />

                <div className="relative flex items-center gap-3.5 mb-5">
                  <div
                    className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${style.iconWrap} border flex items-center justify-center shrink-0`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-lg text-slate-premium">
                      {category.title}
                    </h3>
                    <span className="text-xs font-mono text-slate-silver">
                      {category.skills.length} Technologies &amp; Concepts
                    </span>
                  </div>
                </div>

                <div className="relative flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-slate-premium/95 transition-all duration-200 ${style.chipHover}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
