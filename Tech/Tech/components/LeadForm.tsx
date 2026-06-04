'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { MagneticButton } from './MagneticButton';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  business: '',
  budget: '',
  requirements: '',
};

export function LeadForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (key: keyof typeof initialForm, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error('Failed to submit');
      }

      setForm(initialForm);
      setStatus('success');
    } catch (error) {
      setStatus('error');
    }
  };

  const inputClass =
    'w-full rounded-2xl border border-white/[0.08] bg-black/40 px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 outline-none transition focus:border-white/25 focus:bg-black/60';

  return (
    <div className="rounded-[28px] border border-white/[0.08] bg-white/[0.02] p-8 backdrop-blur-md lg:p-10">
      <motion.p
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-sm uppercase tracking-[0.3em] text-white/40"
      >
        Send an inquiry
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="mt-3 text-2xl font-bold text-white sm:text-3xl"
      >
        Request a consultation or custom quote
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="mt-3 text-sm leading-relaxed text-zinc-400"
      >
        Share your hiring goals and we&apos;ll propose a recruitment strategy, staffing plan, or workforce solution
        built to scale.
      </motion.p>
      <form className="mt-8 grid gap-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="Full name *"
            className={inputClass}
          />
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="Work email *"
            className={inputClass}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="Phone number"
            className={inputClass}
          />
          <input
            type="text"
            value={form.business}
            onChange={(e) => handleChange('business', e.target.value)}
            placeholder="Company name"
            className={inputClass}
          />
        </div>
        <input
          type="text"
          value={form.budget}
          onChange={(e) => handleChange('budget', e.target.value)}
          placeholder="Estimated budget (optional)"
          className={inputClass}
        />
        <textarea
          required
          value={form.requirements}
          onChange={(e) => handleChange('requirements', e.target.value)}
          rows={5}
          placeholder="Tell us about your hiring needs, roles, and timeline *"
          className={`${inputClass} resize-none`}
        />
        <MagneticButton>
          <button
            type="submit"
            disabled={status === 'loading'}
            className="inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-4 text-sm font-bold text-black shadow-[0_0_40px_rgba(255,255,255,0.08)] transition hover:bg-zinc-200 disabled:opacity-60"
          >
            {status === 'loading' ? 'Submitting...' : 'Send Inquiry'}
          </button>
        </MagneticButton>
      </form>
      {status === 'success' && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200"
        >
          Your message was received. We&apos;ll reach out within one business day.
        </motion.p>
      )}
      {status === 'error' && (
        <p className="mt-4 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          Submission failed. Please try again or email us directly.
        </p>
      )}
    </div>
  );
}
