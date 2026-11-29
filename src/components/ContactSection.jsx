import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  Download,
  Send,
  AlertCircle,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ContactSection({ prefersReducedMotion }) {
  const { contact } = portfolioData;
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a short subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    if (!validate()) return;

    // Do NOT simulate successful message delivery without a configured backend/email service.
    if (!contact.formEndpoint) {
      setStatus({
        type: 'unconfigured',
        message:
          'Contact form delivery is not connected to a backend or email service yet. Add a form endpoint in src/data/portfolioData.js (contact.formEndpoint) or reach out directly via the email link.',
      });
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Submission failed');
      setStatus({
        type: 'success',
        message: 'Thank you! Your message has been sent.',
      });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus({
        type: 'error',
        message:
          'Could not deliver message via the configured endpoint. Please verify contact.formEndpoint or email directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleResumeCheck = async () => {
    try {
      const res = await fetch(contact.resumePath, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && !contentType.includes('text/html')) {
        const a = document.createElement('a');
        a.href = contact.resumePath;
        a.download = 'RAMU_SOUNDARYA_R_Resume.pdf';
        document.body.appendChild(a);
        a.click();
        a.remove();
        return;
      }
    } catch {
      // handled below
    }
    setStatus({
      type: 'unconfigured',
      message: 'Resume PDF placeholder: place your resume at public/resume.pdf to enable download.',
    });
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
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
            <Mail className="w-3.5 h-3.5" />
            <span>Contact</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-premium tracking-tight">
            {contact.heading}
          </h2>
          <p className="text-slate-silver mt-3 text-base">{contact.subheading}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Direct Channels */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="p-6 sm:p-7 rounded-3xl glass-panel space-y-5">
              <h3 className="font-heading font-semibold text-xl text-slate-premium">
                Professional Channels
              </h3>

              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-cyan-electric/45 transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-cyan-electric/15 border border-cyan-electric/30 flex items-center justify-center text-cyan-electric shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="block text-xs font-mono text-slate-silver uppercase">
                    Email {contact.emailIsPlaceholder && '(Editable Placeholder)'}
                  </span>
                  <span className="block text-sm font-medium text-slate-premium group-hover:text-cyan-electric truncate">
                    {contact.email}
                  </span>
                </div>
              </a>

              {contact.phone && (
                <a
                  href={`tel:${contact.phone}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-cyan-electric/45 transition-colors group"
                >
                  <div className="w-11 h-11 rounded-xl bg-cyan-electric/15 border border-cyan-electric/30 flex items-center justify-center text-cyan-electric shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-xs font-mono text-slate-silver uppercase">
                      Phone
                    </span>
                    <span className="block text-sm font-medium text-slate-premium group-hover:text-cyan-electric truncate">
                      {contact.phone}
                    </span>
                  </div>
                </a>
              )}

              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-cyan-electric/45 transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-royal-blue/20 border border-royal-blue/40 flex items-center justify-center text-blue-400 shrink-0">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="block text-xs font-mono text-slate-silver uppercase">
                    LinkedIn {contact.linkedinIsPlaceholder && '(Editable Placeholder)'}
                  </span>
                  <span className="block text-sm font-medium text-slate-premium group-hover:text-cyan-electric truncate">
                    {contact.linkedin}
                  </span>
                </div>
              </a>

              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-cyan-electric/45 transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-soft-purple/20 border border-soft-purple/40 flex items-center justify-center text-purple-300 shrink-0">
                  <Github className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="block text-xs font-mono text-slate-silver uppercase">
                    GitHub {contact.githubIsPlaceholder && '(Editable Placeholder)'}
                  </span>
                  <span className="block text-sm font-medium text-slate-premium group-hover:text-cyan-electric truncate">
                    {contact.github}
                  </span>
                </div>
              </a>

              <button
                type="button"
                onClick={handleResumeCheck}
                className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-electric/20 to-royal-blue/25 border border-cyan-electric/40 hover:border-cyan-electric text-sm font-semibold text-slate-premium hover:text-cyan-electric transition-all"
              >
                <Download className="w-4 h-4 text-cyan-electric" />
                <span>Download Resume (PDF)</span>
              </button>
            </div>
          </motion.div>

          {/* Right: Validated Contact Form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 rounded-3xl glass-panel space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-silver mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Recruiter / Hiring Manager"
                    className="w-full px-4 py-3 rounded-xl bg-navy-950/70 border border-white/15 focus:border-cyan-electric focus:outline-none text-sm text-slate-premium placeholder:text-slate-silver/50"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-silver mb-2"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-navy-950/70 border border-white/15 focus:border-cyan-electric focus:outline-none text-sm text-slate-premium placeholder:text-slate-silver/50"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-silver mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Internship / Role / Project Collaboration"
                  className="w-full px-4 py-3 rounded-xl bg-navy-950/70 border border-white/15 focus:border-cyan-electric focus:outline-none text-sm text-slate-premium placeholder:text-slate-silver/50"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-silver mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your message here..."
                  className="w-full px-4 py-3 rounded-xl bg-navy-950/70 border border-white/15 focus:border-cyan-electric focus:outline-none text-sm text-slate-premium placeholder:text-slate-silver/50 resize-y"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              {status && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 p-4 rounded-2xl border text-xs sm:text-sm ${
                    status.type === 'success'
                      ? 'bg-emerald-500/10 border-emerald-400/35 text-emerald-200'
                      : status.type === 'error'
                      ? 'bg-rose-500/10 border-rose-400/35 text-rose-200'
                      : 'bg-cyan-electric/10 border-cyan-electric/35 text-slate-premium'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  ) : status.type === 'error' ? (
                    <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  ) : (
                    <Info className="w-4 h-4 text-cyan-electric shrink-0 mt-0.5" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-navy-950 bg-gradient-to-r from-cyan-electric to-blue-400 hover:from-cyan-300 hover:to-blue-300 shadow-cyan-glow transition-all disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-electric"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
