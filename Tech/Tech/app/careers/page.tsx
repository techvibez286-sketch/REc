'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { MagneticButton } from '@/components/MagneticButton';
import { careers, forJobSeekers, jobSeekerBenefits } from '@/lib/siteData';

export default function CareersPage() {
  return (
    <div className="relative mx-auto max-w-7xl px-6 pb-32 pt-8 lg:px-8">
      {/* Job seekers hero */}
      <section className="relative mx-auto flex max-w-5xl flex-col items-center text-center lg:pt-16">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -left-40 -top-40 h-96 w-96 bg-purple-500/10 blur-[150px]" />
          <div className="absolute -bottom-40 -right-40 h-96 w-96 bg-blue-500/10 blur-[150px]" />
        </div>

        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm uppercase tracking-[0.3em] text-white/40"
        >
          {forJobSeekers.label}
        </motion.p>

        <h1 className="mt-6 text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl">
          {forJobSeekers.title}
        </h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400"
        >
          {forJobSeekers.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-10 w-full max-w-xl rounded-[28px] border border-white/[0.08] bg-white/[0.02] p-8 text-left backdrop-blur-md"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">{forJobSeekers.whyTitle}</p>
          <ul className="mt-4 space-y-3">
            {jobSeekerBenefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-3 text-sm text-zinc-300">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-400/80" />
                {benefit}
              </li>
            ))}
          </ul>
        </motion.div>

        <MagneticButton className="mt-10">
          <Link
            href={forJobSeekers.ctaHref}
            className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-black transition hover:bg-zinc-200"
          >
            {forJobSeekers.cta}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </MagneticButton>
      </section>

      {/* Internal openings */}
      <section className="mt-40">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-white/40">Join our team</p>
          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">Open Positions at Techyvibez Career</h2>
          <p className="mt-4 text-zinc-400">
            Build the future of recruitment and workforce solutions with us.
          </p>
        </div>

        <div className="grid gap-6">
          {careers.map((job, idx) => (
            <motion.div
              key={job.position}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative flex flex-col justify-between gap-6 overflow-hidden rounded-[24px] border border-white/[0.08] bg-white/[0.02] p-8 backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/[0.04] sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-white/40">{job.type}</p>
                <h3 className="mt-3 text-2xl font-bold text-white transition-colors group-hover:text-zinc-200">
                  {job.position}
                </h3>
                <p className="mt-2 text-zinc-400">{job.location}</p>
              </div>
              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center justify-center rounded-full bg-white px-8 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
              >
                Apply Now
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
