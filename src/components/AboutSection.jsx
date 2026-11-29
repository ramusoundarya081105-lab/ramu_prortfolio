import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Layers, Cloud, Sparkles, UserCheck } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const ICON_MAP = {
  Cpu,
  Layers,
  Cloud,
  Sparkles,
};

export default function AboutSection({ prefersReducedMotion }) {
  const { about, personal } = portfolioData;

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-mono uppercase tracking-widest text-cyan-electric mb-4">
            <UserCheck className="w-3.5 h-3.5" />
            <span>About Me</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-premium tracking-tight">
            {about.heading}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Primary Glass Bio Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 p-6 sm:p-8 rounded-3xl glass-panel glass-panel-hover flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <p className="text-base sm:text-lg leading-relaxed text-slate-premium/95">
                {about.summary}
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-slate-silver">
                {about.philosophy}
              </p>
            </div>

            <div className="pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                <span className="block text-xs font-mono uppercase tracking-wider text-cyan-electric">
                  Degree Program
                </span>
                <span className="block font-heading font-semibold text-sm text-slate-premium mt-1">
                  B.E. Computer Science &amp; Engineering
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                <span className="block text-xs font-mono uppercase tracking-wider text-cyan-electric">
                  Expected Graduation
                </span>
                <span className="block font-heading font-semibold text-sm text-slate-premium mt-1">
                  {personal.expectedGraduation} • Fresher Profile
                </span>
              </div>
            </div>
          </motion.div>

          {/* Four Pillars Bento Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {about.highlights.map((item, idx) => {
              const Icon = ICON_MAP[item.icon] || Cpu;
              return (
                <motion.div
                  key={item.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="p-6 rounded-3xl glass-panel glass-panel-hover flex flex-col gap-4"
                >
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-electric/20 to-royal-blue/20 border border-cyan-electric/30 flex items-center justify-center text-cyan-electric">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-lg text-slate-premium">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-silver mt-2">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
