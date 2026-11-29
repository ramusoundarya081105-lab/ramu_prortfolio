import React from 'react';
import { motion } from 'framer-motion';
import { Radio, Cpu, Wifi, Cloud, Server, Database, Monitor, ArrowRight } from 'lucide-react';

const PIPELINE_NODES = [
  { label: 'IoT Sensors', icon: Radio },
  { label: 'ESP32 MCU', icon: Cpu },
  { label: 'Wi-Fi Network', icon: Wifi },
  { label: 'Cloud Infra', icon: Cloud },
  { label: 'Backend API', icon: Server },
  { label: 'Database', icon: Database },
  { label: 'Web Dashboard', icon: Monitor },
];

export default function ArchitectureStrip({ prefersReducedMotion }) {
  return (
    <section
      aria-label="Illustrative IoT and Cloud System Architecture"
      className="relative py-8 sm:py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="p-5 sm:p-6 rounded-3xl glass-panel border border-cyan-electric/25"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-electric">
              End-to-End Architecture Visualization
            </span>
            <span className="text-[11px] text-slate-silver">
              Illustrative 3D &amp; system flow demonstrating hardware-to-cloud concepts
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5">
            {PIPELINE_NODES.map((node, idx) => {
              const Icon = node.icon;
              return (
                <React.Fragment key={node.label}>
                  <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 hover:border-cyan-electric/45 transition-colors">
                    <Icon className="w-4 h-4 text-cyan-electric shrink-0" aria-hidden="true" />
                    <span className="text-xs sm:text-sm font-medium text-slate-premium whitespace-nowrap">
                      {node.label}
                    </span>
                  </div>
                  {idx < PIPELINE_NODES.length - 1 && (
                    <ArrowRight
                      className="w-3.5 h-3.5 text-cyan-electric/60 hidden xl:block shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
