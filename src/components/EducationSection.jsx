import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, BookOpen } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function EducationSection({ prefersReducedMotion }) {
  return (
    <section id="education" className="relative py-20 sm:py-28">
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
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Education</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-premium tracking-tight">
            Academic Foundation
          </h2>
        </motion.div>

        {/* Education Timeline */}
        <div className="relative max-w-4xl">
          <div
            aria-hidden="true"
            className="absolute left-4 sm:left-6 top-3 bottom-3 w-px bg-gradient-to-b from-cyan-electric to-royal-blue/30"
          />

          <div className="space-y-6">
            {portfolioData.education.map((edu) => (
              <motion.div
                key={edu.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55 }}
                className="relative pl-12 sm:pl-16"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-2 sm:left-4 top-7 w-4 h-4 rounded-full bg-navy-950 border-2 border-cyan-electric shadow-[0_0_14px_rgba(0,229,255,0.75)]"
                />

                <article className="p-6 sm:p-8 rounded-3xl glass-panel glass-panel-hover">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-block px-2.5 py-0.5 rounded-md bg-royal-blue/20 border border-royal-blue/40 text-xs font-mono text-blue-200">
                          {edu.status}
                        </span>
                        {edu.score && (
                          <span className="inline-block px-2.5 py-0.5 rounded-md bg-cyan-electric/15 border border-cyan-electric/35 text-xs font-mono text-cyan-electric">
                            {edu.score}
                          </span>
                        )}
                      </div>
                      <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-premium">
                        {edu.degree}
                      </h3>
                      <p className="text-base font-medium text-cyan-electric">
                        {edu.institution}
                      </p>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1.5 text-xs sm:text-sm text-slate-silver shrink-0">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-cyan-electric" />
                        <span>{edu.period}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-royal-blue" />
                        <span>{edu.location}</span>
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/10">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-silver mb-3">
                      <BookOpen className="w-3.5 h-3.5 text-cyan-electric" />
                      <span>Core Engineering Interests</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {edu.focusAreas.map((area) => (
                        <span
                          key={area}
                          className="px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm text-slate-premium/90"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
