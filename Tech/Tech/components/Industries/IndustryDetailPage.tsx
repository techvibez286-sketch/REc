'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import gsap from 'gsap';
import { industries } from '@/lib/siteData';
import { MagneticButton } from '@/components/MagneticButton';
import { ChevronRight, Lightbulb, TrendingUp, Users, CheckCircle, Award } from 'lucide-react';

function AccordionItem({
  question,
  answer,
  isOpen,
  toggleOpen,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  toggleOpen: () => void;
}) {
  return (
    <motion.div
      initial={false}
      animate={{ backgroundColor: isOpen ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.02)' }}
      className="overflow-hidden rounded-[24px] border border-white/[0.08] backdrop-blur-sm"
    >
      <button
        onClick={toggleOpen}
        className="flex w-full items-center justify-between p-6 text-left text-lg font-bold text-white"
      >
        {question}
        <motion.div initial={false} animate={{ rotate: isOpen ? 90 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronRight className="h-6 w-6 text-white/60" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial="collapsed"
            animate="open"
            exit="collapsed"
            variants={{
              open: { opacity: 1, height: 'auto' },
              collapsed: { opacity: 0, height: 0 },
            }}
            transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
            className="px-6 pb-6 leading-relaxed text-zinc-400"
          >
            {answer}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function AnimatedCounter({ value, label }: { value: string; label: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  const numericValue = parseInt(value.replace(/\D/g, ''), 10);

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
      className="rounded-[24px] border border-white/[0.08] bg-white/[0.02] p-8 text-center backdrop-blur-sm transition-colors hover:bg-white/[0.04]"
    >
      <p className="text-4xl font-bold text-white">
        {count}
        {value.replace(/[0-9]/g, '')}
      </p>
      <p className="mt-2 text-sm uppercase tracking-[0.2em] text-zinc-500">{label}</p>
    </div>
  );
}

function FloatingElement({
  children,
  delay,
  style,
}: {
  children: React.ReactNode;
  delay: number;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div
      initial={{ y: 0, opacity: 0 }}
      animate={{ y: [0, -15, 0], opacity: 1 }}
      transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay }}
      className="absolute text-5xl text-white/10"
      style={style}
    >
      {children}
    </motion.div>
  );
}

export function IndustryDetailPage({ industryName }: { industryName: string }) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const industry = industries.find((i) => i.name === industryName);

  if (!industry) return null;

  return (
    <div className="relative mx-auto max-w-7xl px-6 pb-32 pt-8 lg:px-8">
      <section className="relative mx-auto flex min-h-[60vh] max-w-5xl flex-col items-center justify-center text-center lg:pt-24">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -left-40 -top-40 h-96 w-96 bg-blue-500/10 blur-[150px]" />
          <div className="absolute -bottom-40 -right-40 h-96 w-96 bg-purple-500/10 blur-[150px]" />
        </div>

        <FloatingElement delay={0.5} style={{ top: '10%', left: '5%' }}>
          <Lightbulb />
        </FloatingElement>
        <FloatingElement delay={2} style={{ top: '20%', right: '10%' }}>
          <TrendingUp />
        </FloatingElement>
        <FloatingElement delay={3.5} style={{ bottom: '20%', left: '15%' }}>
          <Users />
        </FloatingElement>

        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex flex-col items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] px-6 py-2 text-sm uppercase tracking-[0.3em] text-zinc-400 backdrop-blur-md"
        >
          <span>Industry Focus</span>
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mt-6 text-5xl font-bold leading-tight tracking-tight text-white sm:text-7xl"
        >
          {industry.heroTitle}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-zinc-400"
        >
          {industry.heroDescription}
        </motion.p>

        <div className="relative z-20 mt-12 flex flex-wrap justify-center gap-4">
          <MagneticButton className="z-10">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-sm font-bold text-black shadow-[0_0_40px_rgba(255,255,255,0.1)] transition-all hover:scale-[1.02] hover:bg-zinc-200 active:scale-[0.98]"
            >
              Hire {industry.name} Talent
            </Link>
          </MagneticButton>
          <MagneticButton>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] px-8 py-4 text-sm font-medium text-white backdrop-blur-md transition-all hover:border-white/20 hover:bg-white/[0.06]"
            >
              Book Consultation
            </Link>
          </MagneticButton>
        </div>
      </section>

      <section className="mx-auto mt-40 max-w-4xl space-y-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-4xl font-bold tracking-tight text-white"
        >
          Industry Overview
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-center text-lg leading-relaxed text-zinc-400"
        >
          {industry.overview.brief}
        </motion.p>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="rounded-[24px] border border-white/[0.08] bg-white/[0.02] p-8 backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/[0.04]"
          >
            <h3 className="mb-3 flex items-center gap-2 text-xl font-bold text-white">
              <Lightbulb className="h-5 w-5 text-white/60" /> Market Demand
            </h3>
            <p className="leading-relaxed text-zinc-400">{industry.overview.marketDemand}</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="rounded-[24px] border border-white/[0.08] bg-white/[0.02] p-8 backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/[0.04]"
          >
            <h3 className="mb-3 flex items-center gap-2 text-xl font-bold text-white">
              <TrendingUp className="h-5 w-5 text-white/60" /> Hiring Trends
            </h3>
            <p className="leading-relaxed text-zinc-400">{industry.overview.hiringTrends}</p>
          </motion.div>
        </div>
      </section>

      <section className="mt-40">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center text-4xl font-bold tracking-tight text-white"
        >
          Key Roles We Hire
        </motion.h2>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
          {industry.keyRoles.map((role, i) => (
            <motion.div
              key={role.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-[24px] border border-white/[0.08] bg-white/[0.02] p-6 text-center backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/[0.04]"
            >
              <div className="mb-4 text-4xl">{role.icon || '👤'}</div>
              <h3 className="text-lg font-bold text-white">{role.name}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mt-40">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center text-4xl font-bold tracking-tight text-white"
        >
          Skills & Technologies
        </motion.h2>
        <div className="flex flex-wrap justify-center gap-3">
          {industry.skillsTech.map((skill, i) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              className="rounded-full border border-white/[0.08] bg-white/[0.03] px-5 py-2 text-sm font-medium text-white backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/[0.06]"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-40 max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center text-4xl font-bold tracking-tight text-white"
        >
          Our Recruitment Process
        </motion.h2>
        <div className="relative">
          <div className="absolute left-1/2 hidden h-full w-[2px] -translate-x-1/2 bg-white/[0.08] md:block" />
          <div className="grid gap-12 md:gap-y-20">
            {industry.recruitmentProcess.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`flex flex-col items-center gap-6 md:flex-row ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="text-center md:w-1/2 md:text-left">
                  <div className="mb-4 flex items-center justify-center gap-4 md:justify-start">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-white/[0.15] bg-white/[0.08] text-lg font-bold text-white">
                      {i + 1}
                    </div>
                    <h3 className="text-2xl font-bold text-white">{step.step}</h3>
                  </div>
                  <p className="leading-relaxed text-zinc-400">{step.description}</p>
                </div>
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-40">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center text-4xl font-bold tracking-tight text-white"
        >
          Why Choose Techyvibez Career for {industry.name}?
        </motion.h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industry.whyChooseUsIndustry.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-[24px] border border-white/[0.08] bg-white/[0.02] p-8 backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/[0.04]"
            >
              <h3 className="mb-3 flex items-center gap-2 text-xl font-bold text-white">
                <CheckCircle className="h-5 w-5 text-white/60" /> {reason.title}
              </h3>
              <p className="leading-relaxed text-zinc-400">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mt-40">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center text-4xl font-bold tracking-tight text-white"
        >
          {industry.name} at a Glance
        </motion.h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {industry.statsIndustry.map((stat) => (
            <AnimatedCounter key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </div>
      </section>

      <section className="mt-40">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center text-4xl font-bold tracking-tight text-white"
        >
          Success Stories in {industry.name}
        </motion.h2>
        <div className="grid gap-6 md:grid-cols-3">
          {industry.caseStudiesIndustry.map((cs, i) => (
            <motion.div
              key={cs.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-[24px] border border-white/[0.08] bg-white/[0.02] p-8 backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/[0.04]"
            >
              <h3 className="mb-3 text-xl font-bold text-white">{cs.title}</h3>
              <p className="leading-relaxed text-zinc-400">{cs.description}</p>
              <p className="mt-4 flex items-center gap-2 text-sm font-bold text-white">
                <Award className="h-4 w-4 text-white/60" /> Result: {cs.result}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-40 max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center text-4xl font-bold tracking-tight text-white"
        >
          Frequently Asked Questions
        </motion.h2>
        <div className="space-y-4">
          {industry.faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              question={faq.question}
              answer={faq.answer}
              isOpen={openFaqIndex === i}
              toggleOpen={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
            />
          ))}
        </div>
      </section>

      <section className="mt-40 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl"
        >
          Ready to Build Your Team?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mx-auto mb-12 max-w-3xl text-lg leading-relaxed text-zinc-400"
        >
          Let Techyvibez Career connect you with the talent that drives success.
        </motion.p>
        <div className="flex flex-wrap justify-center gap-4">
          <MagneticButton className="z-10">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-sm font-bold text-black shadow-[0_0_40px_rgba(255,255,255,0.1)] transition-all hover:scale-[1.02] hover:bg-zinc-200 active:scale-[0.98]"
            >
              Hire Talent Now
            </Link>
          </MagneticButton>
          <MagneticButton>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] px-8 py-4 text-sm font-medium text-white backdrop-blur-md transition-all hover:border-white/20 hover:bg-white/[0.06]"
            >
              Schedule a Consultation
            </Link>
          </MagneticButton>
        </div>
      </section>
    </div>
  );
}
