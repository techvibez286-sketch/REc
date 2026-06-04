'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckCircle2, Briefcase, GraduationCap, ArrowRight } from 'lucide-react';
import { employerOfferings, jobSeekerBenefits, forEmployers, forJobSeekers } from '@/lib/siteData';

export function EmployersJobSeekersSection() {
  return (
    <section className="mt-40">
      <div className="grid gap-8 lg:grid-cols-2">
        {/* For Employers */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="group relative overflow-hidden rounded-[30px] border border-white/[0.08] bg-white/[0.02] p-10 backdrop-blur-xl transition-all hover:border-white/20"
        >
          <div className="absolute -bottom-20 -right-20 h-60 w-60 bg-blue-500/10 blur-[100px] transition-all group-hover:bg-blue-500/20" />
          <div className="absolute top-0 right-0 p-8 text-7xl font-bold tracking-tighter text-white/[0.03]">HIRE</div>
          <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white/70">
              <Briefcase className="h-3.5 w-3.5" />
              {forEmployers.label}
            </div>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">{forEmployers.title}</h2>
            <p className="leading-relaxed text-zinc-400">{forEmployers.description}</p>
            <ul className="grid gap-3 sm:grid-cols-1">
              {employerOfferings.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-zinc-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500/80" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href={forEmployers.ctaHref}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-black transition hover:bg-zinc-200"
            >
              {forEmployers.cta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>

        {/* For Job Seekers */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="group relative overflow-hidden rounded-[30px] border border-white/[0.08] bg-white/[0.02] p-10 backdrop-blur-xl transition-all hover:border-white/20"
        >
          <div className="absolute -bottom-20 -right-20 h-60 w-60 bg-purple-500/10 blur-[100px] transition-all group-hover:bg-purple-500/20" />
          <div className="absolute top-0 right-0 p-8 text-7xl font-bold tracking-tighter text-white/[0.03]">JOIN</div>
          <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white/70">
              <GraduationCap className="h-3.5 w-3.5" />
              {forJobSeekers.label}
            </div>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">{forJobSeekers.title}</h2>
            <p className="leading-relaxed text-zinc-400">{forJobSeekers.description}</p>
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-white/50">
                {forJobSeekers.whyTitle}
              </p>
              <ul className="grid gap-3">
                {jobSeekerBenefits.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-zinc-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-400/80" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href={forJobSeekers.ctaHref}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.05] px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition hover:border-white/25 hover:bg-white/[0.08]"
            >
              {forJobSeekers.cta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
