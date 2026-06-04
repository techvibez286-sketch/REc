'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { MagneticButton } from './MagneticButton';

const initialState = {
  service: 'Recruitment Services',
  budget: '',
  requirements: '',
};

export function QuoteForm() {
  const [form, setForm] = useState(initialState);
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setResult(null);

    const response = await fetch('/api/quote', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    if (!response.ok) {
      setResult('Could not generate quote. Try again later.');
      setLoading(false);
      return;
    }

    const data = await response.json();
    setResult(data.proposal ?? 'Your quote request has been received.');
    setLoading(false);
  };

  const updateField = (key: keyof typeof initialState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="section-card max-w-3xl">
      <motion.p 
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        className="text-sm uppercase tracking-[0.3em] text-white/40"
      >
        Quote generator
      </motion.p>
      <motion.h2 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mt-3 text-3xl font-semibold text-white sm:text-4xl"
      >
        Estimate cost and download a proposal preview.
      </motion.h2>
      <form className="mt-8 grid gap-4" onSubmit={handleSubmit}>
        <label className="grid gap-2 text-sm text-slate-300">
          Service
          <select value={form.service} onChange={(event) => updateField('service', event.target.value)} className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none">
            <option>Recruitment Services</option>
            <option>Staffing Solutions</option>
            <option>Payroll Management</option>
            <option>Workforce Outsourcing</option>
            <option>Executive Search</option>
            <option>Vendor Management</option>
          </select>
        </label>
        <input value={form.budget} onChange={(e) => updateField('budget', e.target.value)} placeholder="Budget range" className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none" />
        <textarea value={form.requirements} onChange={(e) => updateField('requirements', e.target.value)} rows={4} placeholder="Project requirements" className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none" />
        <MagneticButton>
          <button type="submit" className="w-full rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-slate-200">
            {loading ? 'Generating...' : 'Generate Quote'}
          </button>
        </MagneticButton>
      </form>
      {result ? <div className="mt-6 rounded-3xl border border-white/10 bg-slate-950/80 p-5 text-sm text-slate-200">{result}</div> : null}
    </div>
  );
}
