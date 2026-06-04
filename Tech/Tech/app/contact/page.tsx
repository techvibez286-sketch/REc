'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Mail,
  Clock,
  MessageSquare,
  Calendar,
  Briefcase,
  ArrowRight,
  Globe,
  CheckCircle2,
} from 'lucide-react';
import { LeadForm } from '@/components/LeadForm';
import { siteConfig, services } from '@/lib/siteData';

const contactChannels = [
  {
    icon: Mail,
    label: 'Careers & Applications',
    value: siteConfig.emails.careers,
    href: `mailto:${siteConfig.emails.careers}`,
    description: 'For job seekers and career-related inquiries.',
  },
  {
    icon: Briefcase,
    label: 'HR & Business Inquiries',
    value: siteConfig.emails.hr,
    href: `mailto:${siteConfig.emails.hr}`,
    description: 'For hiring, staffing, payroll, and partnership requests.',
  },
];

const expectations = [
  'We respond within one business day',
  'Dedicated consultant assigned to your inquiry',
  'Custom proposal tailored to your hiring needs',
  'Confidential handling of all workforce requirements',
];

export default function ContactPage() {
  const serviceHighlights = services.slice(0, 4).map((s) => s.title);

  return (
    <div className="relative mx-auto max-w-7xl px-6 pb-32 pt-8 lg:px-8">
      {/* Hero */}
      <section className="relative mx-auto flex max-w-5xl flex-col items-center text-center lg:pt-16">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -left-40 -top-40 h-96 w-96 bg-blue-500/10 blur-[150px]" />
          <div className="absolute -bottom-40 -right-40 h-96 w-96 bg-purple-500/10 blur-[150px]" />
        </div>

        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex flex-col items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] px-6 py-2 text-sm uppercase tracking-[0.3em] text-zinc-400 backdrop-blur-md"
        >
          <span>Contact</span>
          <span className="text-[10px] tracking-[0.5em] text-white/40">{siteConfig.tagline}</span>
        </motion.p>

        <h1 className="mt-6 text-5xl font-bold leading-tight tracking-tight text-white sm:text-7xl">
          {"Let's build your workforce together.".split(' ').map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              className="mr-[0.2em] inline-block"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400"
        >
          Book a consultation, request a custom quote, or reach out directly. Our team will help you design the right
          recruitment, staffing, or workforce solution for your business.
        </motion.p>
      </section>

      {/* Main: info + form */}
      <section className="mt-20 grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-start lg:gap-16">
        <div className="space-y-8">
          {/* Quick contact cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {contactChannels.map((channel, i) => (
              <motion.a
                key={channel.label}
                href={channel.href}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group block rounded-[24px] border border-white/[0.08] bg-white/[0.02] p-6 backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/[0.04]"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.05] transition-colors group-hover:bg-white/[0.1]">
                  <channel.icon className="h-5 w-5 text-white/70" />
                </div>
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">{channel.label}</p>
                <p className="mt-2 font-semibold text-white transition-colors group-hover:text-blue-300">
                  {channel.value}
                </p>
                <p className="mt-2 text-sm text-zinc-500">{channel.description}</p>
              </motion.a>
            ))}
          </div>

          {/* Website */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 rounded-[24px] border border-white/[0.08] bg-white/[0.02] p-6 backdrop-blur-sm"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.05]">
              <Globe className="h-5 w-5 text-white/70" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Website</p>
              <p className="mt-1 font-medium text-white">{siteConfig.website}</p>
            </div>
          </motion.div>

          {/* Consultation highlights */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[28px] border border-white/[0.08] bg-white/[0.02] p-8 backdrop-blur-md"
          >
            <p className="text-sm uppercase tracking-[0.3em] text-white/40">Consultation</p>
            <p className="mt-3 text-lg font-medium text-white">
              Schedule a discovery call to discuss your hiring goals and workforce needs.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div className="flex items-start gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-white/50" />
                <div>
                  <p className="text-sm font-semibold text-white">Flexible scheduling</p>
                  <p className="mt-1 text-xs text-zinc-500">Pick a time that works for your team.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                <MessageSquare className="mt-0.5 h-5 w-5 shrink-0 text-white/50" />
                <div>
                  <p className="text-sm font-semibold text-white">Service selection</p>
                  <p className="mt-1 text-xs text-zinc-500">Recruitment, staffing, payroll & more.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* What to expect */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[24px] border border-white/[0.08] bg-white/[0.02] p-6 backdrop-blur-sm"
          >
            <div className="mb-4 flex items-center gap-2">
              <Clock className="h-4 w-4 text-white/50" />
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-zinc-400">What to expect</p>
            </div>
            <ul className="space-y-3">
              {expectations.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-zinc-400">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500/80" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:sticky lg:top-28"
        >
          <LeadForm />
        </motion.div>
      </section>

      {/* Services inquiry */}
      <section className="mt-40">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-white/40">How we can help</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Solutions you can inquire about
          </h2>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {serviceHighlights.map((title, i) => (
            <motion.span
              key={title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-full border border-white/[0.08] bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm"
            >
              {title}
            </motion.span>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-xl text-center text-sm text-zinc-500">
          Not sure which service fits? Submit the form and we&apos;ll recommend the best approach for your goals.
        </p>
      </section>

      {/* Bottom CTA */}
      <section className="mt-40">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-between gap-6 rounded-[28px] border border-white/[0.08] bg-white/[0.02] p-10 text-center backdrop-blur-md sm:flex-row sm:text-left lg:p-12"
        >
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/40">Explore more</p>
            <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
              Learn about our services and industries
            </h2>
            <p className="mt-2 max-w-lg text-zinc-400">
              Discover how Techyvibez Career supports hiring across sectors nationwide.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap justify-center gap-3">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-black transition hover:bg-zinc-200"
            >
              View Services
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] px-6 py-3 text-sm font-medium text-white transition hover:border-white/20 hover:bg-white/[0.06]"
            >
              About Us
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
