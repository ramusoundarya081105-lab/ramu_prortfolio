import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Trophy, FileBadge2, Image as ImageIcon, ZoomIn, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

function CertificateThumbnail({ item, onPreview }) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !item.image) {
    return (
      <div className="h-44 rounded-2xl bg-navy-900/80 border border-dashed border-cyan-electric/30 flex flex-col items-center justify-center p-4 text-center">
        <ImageIcon className="w-7 h-7 text-cyan-electric/75 mb-2" aria-hidden="true" />
        <p className="text-xs font-medium text-slate-premium">
          Editable Certificate / Event Placeholder
        </p>
        <p className="text-[11px] font-mono text-slate-silver mt-1 break-all">
          {item.placeholderLabel}
        </p>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onPreview(item)}
      className="group/img relative h-44 w-full rounded-2xl overflow-hidden border border-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-electric"
    >
      <img
        src={item.image}
        alt={item.title}
        onError={() => setHasError(true)}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105"
      />
      <div className="absolute inset-0 bg-[#050B18]/45 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-2 text-xs font-medium text-slate-premium">
        <ZoomIn className="w-4 h-4 text-cyan-electric" />
        <span>Preview Certificate</span>
      </div>
    </button>
  );
}

export default function AchievementsSection({ prefersReducedMotion }) {
  const [previewItem, setPreviewItem] = useState(null);

  useEffect(() => {
    if (!previewItem) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewItem]);

  return (
    <section id="achievements" className="relative py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-mono uppercase tracking-widest text-amber-300 border-amber-300/30 mb-4">
            <Trophy className="w-3.5 h-3.5" />
            <span>Achievements &amp; Certifications</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-premium tracking-tight">
            Recognitions, Workshops &amp; Verified Credentials
          </h2>
          <p className="text-slate-silver mt-3 text-base">
            Academic project expo honors, internship certifications, and technical workshop
            participation. Add real images in{' '}
            <code className="text-cyan-electric text-sm">public/images/</code> to enable
            full-screen preview.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioData.achievements.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className={`relative p-6 rounded-3xl glass-panel glass-panel-hover flex flex-col justify-between gap-5 overflow-hidden ${
                item.highlight
                  ? 'border-amber-300/35 shadow-[0_12px_40px_-14px_rgba(251,191,36,0.22)] md:col-span-2 lg:col-span-1'
                  : ''
              }`}
            >
              {/* Subtle Gold + Cyan radial accent */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full blur-2xl ${
                  item.highlight
                    ? 'bg-gradient-to-br from-amber-400/20 via-cyan-electric/15 to-transparent'
                    : 'bg-gradient-to-br from-cyan-electric/15 to-transparent'
                }`}
              />

              <div className="relative space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono border ${
                      item.highlight
                        ? 'bg-amber-400/15 border-amber-300/40 text-amber-200'
                        : 'bg-cyan-electric/12 border-cyan-electric/30 text-cyan-electric'
                    }`}
                  >
                    {item.highlight ? (
                      <Trophy className="w-3.5 h-3.5" />
                    ) : (
                      <FileBadge2 className="w-3.5 h-3.5" />
                    )}
                    <span>{item.type}</span>
                  </span>
                  {item.highlight && (
                    <Award className="w-5 h-5 text-amber-300 shrink-0" aria-hidden="true" />
                  )}
                </div>

                <div>
                  <h3 className="font-heading font-semibold text-lg text-slate-premium leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs font-medium text-cyan-electric/90 mt-1">
                    {item.issuer}
                  </p>
                  <p className="text-sm text-slate-silver leading-relaxed mt-2.5">
                    {item.description}
                  </p>
                </div>
              </div>

              <CertificateThumbnail item={item} onPreview={setPreviewItem} />
            </motion.article>
          ))}
        </div>
      </div>

      {/* Certificate / Achievement Image Preview Modal */}
      <AnimatePresence>
        {previewItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewItem(null)}
            className="fixed inset-0 z-50 bg-[#020612]/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={previewItem.title}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? {} : { opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full rounded-3xl glass-panel border border-cyan-electric/35 p-4 sm:p-6"
            >
              <div className="flex items-center justify-between gap-4 mb-4">
                <div>
                  <h3 className="font-heading font-semibold text-lg text-slate-premium">
                    {previewItem.title}
                  </h3>
                  <p className="text-xs text-cyan-electric">{previewItem.issuer}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  aria-label="Close certificate preview"
                  className="p-2 rounded-xl bg-white/5 border border-white/15 text-slate-premium hover:text-cyan-electric"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <img
                src={previewItem.image}
                alt={previewItem.title}
                className="w-full max-h-[75vh] object-contain rounded-2xl bg-navy-950"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
