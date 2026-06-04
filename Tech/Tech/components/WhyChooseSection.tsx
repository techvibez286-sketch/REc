'use client';

import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { whyChooseUs } from '@/lib/siteData';

type Props = {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
};

export function WhyChooseSection({
  eyebrow = 'Our Advantage',
  title = 'Why Choose Techyvibez Career?',
  subtitle,
}: Props) {
  return (
    <section className="mt-40">
      <div className="mx-auto mb-16 max-w-4xl text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-white/40">{eyebrow}</p>
        <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl leading-tight">{title}</h2>
        {subtitle && <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-400">{subtitle}</p>}
      </div>
      <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {whyChooseUs.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="rounded-[24px] border border-white/[0.08] bg-white/[0.02] p-8 backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/[0.04]"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.05]">
              <Award className="h-5 w-5 text-white/60" />
            </div>
            <h3 className="text-lg font-bold text-white">{item.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
