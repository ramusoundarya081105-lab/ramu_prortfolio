import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ExperienceSection({ prefersReducedMotion }) {
  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-mono uppercase tracking-widest text-cyan-electric mb-4">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Internship Experience</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-premium tracking-tight">
            Industry Exposure &amp; Practical Training
          </h2>
          <p className="text-slate-silver mt-3 text-base">
            Hands-on internship experience spanning embedded IoT systems, frontend web
            development, and full-stack application delivery.
          </p>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative max-w-4xl">
          {/* Glowing Vertical Line */}
          <div
            aria-hidden="true"
            className="absolute left-4 sm:left-6 top-2 bottom-2 w-px bg-gradient-to-b from-cyan-electric via-royal-blue to-soft-purple/40"
          />

          <div className="space-y-8">
            {portfolioData.internships.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative pl-12 sm:pl-16"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute left-2 sm:left-4 top-6 w-4 h-4 rounded-full bg-navy-950 border-2 border-cyan-electric shadow-[0_0_14px_rgba(0,229,255,0.75)]"
                />

                <article className="p-6 sm:p-8 rounded-3xl glass-panel glass-panel-hover">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-md bg-cyan-electric/15 border border-cyan-electric/30 text-[11px] font-mono text-cyan-electric mb-2">
                        {item.status}
                      </span>
                      <h3 className="font-heading text-xl sm:text-2xl font-semibold text-slate-premium">
                        {item.role}
                      </h3>
                      <p className="text-base font-medium text-blue-300 mt-0.5">
                        {item.company}
                      </p>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1.5 text-xs sm:text-sm text-slate-silver">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-cyan-electric" />
                        <span>{item.period}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-royal-blue" />
                        <span>{item.location}</span>
                      </span>
                    </div>
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-white/10">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-slate-premium/90 pt-2"
                      >
                        <CheckCircle2 className="w-4 h-4 text-cyan-electric shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
