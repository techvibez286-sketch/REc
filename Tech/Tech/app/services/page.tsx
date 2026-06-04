'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { services } from '@/lib/siteData';

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 relative overflow-hidden">
      <div className="breakout-text -right-20 top-40 -rotate-12">SCALE</div>
      <div className="space-y-6">
        <motion.p 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-sm uppercase tracking-[0.3em] text-white/40"
        >
          Services
        </motion.p>
        <h1 className="text-4xl font-semibold text-white sm:text-5xl max-w-4xl leading-tight">
          {"Full-service recruitment, staffing, and workforce solutions for modern brands.".split(" ").map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="inline-block mr-[0.2em]"
            >
              {word}
            </motion.span>
          ))}
        </h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="max-w-3xl text-lg leading-8 text-slate-300"
        >
          From executive search and volume hiring to payroll management and workforce outsourcing, we design and operate end-to-end talent solutions.
        </motion.p>
      </div>
      <div className="mt-24 grid gap-12 lg:grid-cols-2 lg:gap-y-0">
        {services.map((service, idx) => (
          <motion.div 
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.15, type: "spring" }}
            className={`section-card ${idx % 2 === 0 ? 'lg:translate-y-0' : 'lg:translate-y-24'}`}
          >
            <h2 className="text-2xl font-semibold text-white">{service.title}</h2>
            <div className="mt-5 space-y-3 text-slate-300">
              {service.items.map((item) => (
                <div key={item} className="group rounded-3xl border border-white/10 bg-zinc-950/50 p-4 transition hover:border-white/20 hover:bg-zinc-900/50">
                  <p className="font-medium text-white">{item}</p>
                  <p className="mt-2 text-sm text-zinc-500">Strategic delivery, talent architecture, and operational excellence.</p>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="mt-20 rounded-[2rem] border border-white/10 bg-white/5 p-8 text-slate-300 backdrop-blur-xl"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/40">Project workflow</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Discovery, sourcing, vetting, onboarding and management.</h2>
          </div>
          <Link href="/contact" className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm text-white transition hover:border-white/30 hover:text-white">
            Partner With Us
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
