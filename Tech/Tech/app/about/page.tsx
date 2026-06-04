'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import {
  Target,
  Eye,
  Users,
  MapPin,
  ShieldCheck,
  Zap,
  ArrowRight,
  Building2,
  HeartHandshake,
} from 'lucide-react';
import { MagneticButton } from '@/components/MagneticButton';
import { stats, siteConfig, industries } from '@/lib/siteData';
import { WhyChooseSection } from '@/components/WhyChooseSection';
import { EmployersJobSeekersSection } from '@/components/EmployersJobSeekersSection';

const coreValues = [
  {
    icon: HeartHandshake,
    title: 'People First',
    description: 'We prioritize meaningful matches between talent and organizations — not just filling roles.',
  },
  {
    icon: ShieldCheck,
    title: 'Integrity & Trust',
    description: 'Transparent processes, verified credentials, and ethical hiring at every stage.',
  },
  {
    icon: Zap,
    title: 'Speed with Quality',
    description: 'Faster hiring cycles backed by rigorous screening and industry-specific expertise.',
  },
];

const processSteps = [
  { step: '01', title: 'Discover', description: 'Understand your hiring goals, culture, and workforce requirements.' },
  { step: '02', title: 'Source', description: 'Tap into our nationwide talent network and targeted outreach channels.' },
  { step: '03', title: 'Screen', description: 'Evaluate skills, experience, and cultural fit through structured assessments.' },
  { step: '04', title: 'Place & Support', description: 'Coordinate interviews, onboarding, and ongoing workforce management.' },
];

function StatCard({ value, label }: { value: string; label: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  const numericValue = parseInt(value.replace(/\D/g, ''), 10) || 0;

  useEffect(() => {
    if (isInView) {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: numericValue,
        duration: 2,
        ease: 'power3.out',
        onUpdate: () => setCount(Math.floor(obj.val)),
      });
    }
  }, [isInView, numericValue]);

  return (
    <div
      ref={ref}
      className="rounded-[24px] border border-white/[0.08] bg-white/[0.02] p-8 text-center backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/[0.04]"
    >
      <p className="text-4xl font-bold tracking-tight text-white">
        {count}
        {value.replace(/[0-9]/g, '')}
      </p>
      <p className="mt-2 text-sm uppercase tracking-[0.2em] text-zinc-500">{label}</p>
    </div>
  );
}

export default function AboutPage() {
  const displayStats = stats.filter((s) => s.label !== 'Industries');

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
          <span>About Us</span>
          <span className="text-[10px] tracking-[0.5em] text-white/40">{siteConfig.motto}</span>
        </motion.p>

        <h1 className="mt-6 text-5xl font-bold leading-tight tracking-tight text-white sm:text-7xl">
          {'Strategic recruitment and staffing built for lasting impact.'.split(' ').map((word, i) => (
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
          className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400"
        >
          <span className="font-medium text-white">
            Techyvibez Career is the Recruitment, Staffing, Payroll, and Workforce Solutions division of Techyvibez
            Private Limited.
          </span>{' '}
          Founded to bridge the gap between talent and opportunity, we help organizations hire, manage, and retain
          skilled professionals while empowering job seekers to build rewarding careers across India.
        </motion.p>
      </section>

      {/* Stats */}
      <section className="mx-auto mt-20 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-3">
        {displayStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <StatCard value={stat.value} label={stat.label} />
          </motion.div>
        ))}
      </section>

      {/* Mission & Vision */}
      <section className="mt-40 grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="group rounded-[28px] border border-white/[0.08] bg-white/[0.02] p-10 backdrop-blur-md transition-all hover:border-white/20 hover:bg-white/[0.04]"
        >
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.05] text-white transition-colors group-hover:bg-white/[0.1]">
            <Target className="h-7 w-7 text-blue-400/80" />
          </div>
          <h2 className="text-2xl font-bold text-white">Our Mission</h2>
          <p className="mt-4 leading-relaxed text-zinc-400">
            To provide businesses with access to world-class talent and customized workforce solutions, while ensuring
            every professional finds a rewarding and sustainable career path.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="group rounded-[28px] border border-white/[0.08] bg-white/[0.02] p-10 backdrop-blur-md transition-all hover:border-white/20 hover:bg-white/[0.04]"
        >
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.05] text-white transition-colors group-hover:bg-white/[0.1]">
            <Eye className="h-7 w-7 text-purple-400/80" />
          </div>
          <h2 className="text-2xl font-bold text-white">Our Vision</h2>
          <p className="mt-4 leading-relaxed text-zinc-400">
            Deliver a new era of workforce solutions where talent, strategy, and technology work together to remove
            hiring friction and accelerate business success nationwide.
          </p>
        </motion.div>
      </section>

      {/* Core values */}
      <section className="mt-40">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-white/40">What drives us</p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">Our Core Values</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-3">
          {coreValues.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-[24px] border border-white/[0.08] bg-white/[0.02] p-8 text-center backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/[0.04]"
            >
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.05]">
                <item.icon className="h-6 w-6 text-white/70" />
              </div>
              <h3 className="text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <WhyChooseSection
        subtitle="End-to-end recruitment and workforce expertise designed for startups, SMEs, and enterprises."
      />

      {/* Process */}
      <section className="mt-40">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-white/40">How we work</p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">Our Approach</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative rounded-[24px] border border-white/[0.08] bg-white/[0.02] p-8 backdrop-blur-sm transition-all hover:border-white/20"
            >
              <span className="text-3xl font-bold text-white/10">{item.step}</span>
              <h3 className="mt-2 text-xl font-bold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Industries expertise */}
      <section className="mt-40">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-white/40">Sector expertise</p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">Industries We Serve</h2>
          <p className="mt-4 text-lg text-zinc-400">
            Specialized recruitment across IT, BFSI, BPO, Healthcare, Manufacturing, Retail, Logistics, Education, and
            blue-collar workforce sectors.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {industries.map((industry, i) => (
            <motion.span
              key={industry.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/[0.06]"
            >
              <span>{industry.icon}</span>
              {industry.name}
            </motion.span>
          ))}
        </div>
      </section>

      <EmployersJobSeekersSection />

      {/* PAN India */}
      <section className="mt-40">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-6 rounded-[28px] border border-white/[0.08] bg-white/[0.02] p-10 text-center backdrop-blur-md sm:flex-row sm:text-left lg:p-12"
        >
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.05]">
            <MapPin className="h-8 w-8 text-white/70" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">PAN India Presence</h2>
            <p className="mt-3 max-w-2xl text-zinc-400 leading-relaxed">
              From metro hubs to emerging markets, we connect employers and candidates nationwide with localized
              expertise and scalable delivery models.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2 text-sm font-semibold text-zinc-500">
            <Building2 className="h-4 w-4" />
            <Users className="h-4 w-4" />
            <span className="uppercase tracking-widest">India-wide</span>
          </div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="mt-40 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold tracking-tight text-white sm:text-5xl"
        >
          Ready to build your dream team?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mx-auto mt-4 max-w-2xl text-lg text-zinc-400"
        >
          Partner with Techyvibez Career for recruitment, staffing, and workforce solutions tailored to your business.
        </motion.p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <MagneticButton className="z-10">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-black shadow-[0_0_40px_rgba(255,255,255,0.1)] transition-all hover:scale-[1.02] hover:bg-zinc-200 active:scale-[0.98]"
            >
              Get in Touch
              <ArrowRight className="h-4 w-4" />
            </Link>
          </MagneticButton>
          <MagneticButton>
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] px-8 py-4 text-sm font-medium text-white backdrop-blur-md transition-all hover:border-white/20 hover:bg-white/[0.06]"
            >
              Explore Services
            </Link>
          </MagneticButton>
        </div>
      </section>
    </div>
  );
}
