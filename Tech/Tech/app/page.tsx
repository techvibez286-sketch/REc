'use client';

import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { MagneticButton } from '../components/MagneticButton';
import { industries, stats, siteConfig, getIndustryHref } from '../lib/siteData';
import { WhyChooseSection } from '@/components/WhyChooseSection';
import { EmployersJobSeekersSection } from '@/components/EmployersJobSeekersSection';

const TRUSTED_COMPANIES = [
  { name: 'PhonePe', logo: '/logos/phonepe.svg' },
  { name: 'Paytm', logo: '/logos/paytm.svg' },
  { name: 'Oracle', logo: '/logos/oracle.svg' },
  { name: 'Swiggy', logo: '/logos/swiggy.svg' },
  { name: 'Zepto', logo: '/logos/zepto.svg' },
  { name: 'Zomato', logo: '/logos/zomato.svg' },
  { name: 'Blinkit', logo: '/logos/blinkit.svg' },
  { name: 'Flipkart', logo: '/logos/flipkart.svg' },
  { name: 'HDFC Bank', logo: '/logos/hdfc.svg' },
  { name: 'Aditya Birla', logo: '/logos/aditya-birla.svg' },
  { name: 'Radicle Minds', logo: '/logos/radicle-minds.svg' },
  { name: 'Rapido', logo: '/logos/rapido.svg' },
  { name: 'Myntra', logo: '/logos/myntra.svg' },
  { name: 'Amazon', logo: '/logos/amazon.svg' },
  { name: 'TCS', logo: '/logos/tcs.svg' },
  { name: 'Infosys', logo: '/logos/infosys.svg' },
  { name: 'Matrimony', logo: '/logos/matrimony.svg' },
  { name: 'Apple', logo: '/logos/apple.svg' },
  { name: 'Unilet', logo: '/logos/unilet.svg' },
  { name: 'Capgemini', logo: '/logos/capgemini.svg' },
  { name: 'Tech Mahindra', logo: '/logos/tech-mahindra.svg' },
  { name: 'Wipro', logo: '/logos/wipro.svg' },
  { name: 'HCL', logo: '/logos/hcl.svg' },
  { name: 'Cognizant', logo: '/logos/cognizant.svg' },
  { name: 'Google', logo: '/logos/google.svg' },
  { name: 'Startek', logo: '/logos/startek.svg' },
  { name: 'IBM', logo: '/logos/ibm.svg' },
  { name: 'Foxconn', logo: '/logos/foxconn.svg' },
  { name: 'LIC', logo: '/logos/lic.svg' },
  { name: 'JPMorgan Chase', logo: '/logos/jpmorgan-chase.svg' },
  { name: 'Bajaj Finance', logo: '/logos/bajaj-finance.svg' },
  { name: 'Muthoot Finance', logo: '/logos/muthoot-finance.svg' },
  { name: 'Accenture', logo: '/logos/accenture.svg' },
  { name: 'Teleperformance', logo: '/logos/teleperformance.svg' },
  { name: 'HGS', logo: '/logos/hgs.svg' },
];

const heroCards = [
  { label: '10,000+ Placements', value: 'Talent Acquisition' },
  { label: '95% Retention Rate', value: 'Staffing Solutions' },
  { label: '500+ Corporate Clients', value: 'Industry Trust' },
];

function AnimatedCounter({ value, label }: { value: string; label: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  const numericValue = parseInt(value.replace(/\D/g, ''));

  useEffect(() => {
    if (isInView) {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: numericValue,
        duration: 2,
        ease: 'power3.out',
        onUpdate: () => {
          setCount(Math.floor(obj.val));
        }
      });
    }
  }, [isInView, numericValue]);

  return (
    <div ref={ref} className="rounded-[24px] border border-white/[0.08] bg-white/[0.02] p-8 text-center backdrop-blur-sm transition-colors hover:bg-white/[0.04]">
      <p className="text-4xl font-semibold text-white">
        {count}{value.replace(/[0-9]/g, '')}
      </p>
      <p className="mt-2 text-sm uppercase tracking-[0.2em] text-slate-400">{label}</p>
    </div>
  );
}

function HeaderCounter({ value, label }: { value: string; label: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  const numericValue = parseInt(value.replace(/\D/g, '')) || 0;

  useEffect(() => {
    if (isInView) {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: numericValue,
        duration: 2.5,
        ease: 'power4.out',
        onUpdate: () => setCount(Math.floor(obj.val))
      });
    }
  }, [isInView, numericValue]);

  return (
    <div ref={ref} className="flex flex-col items-center mb-12">
      <motion.div 
        initial={{ scale: 0.5, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, type: 'spring' }}
        className="text-7xl font-bold text-white mb-2 tracking-tighter"
      >
        {count}{value.replace(/[0-9]/g, '')}
      </motion.div>
      <div className="text-sm uppercase tracking-[0.4em] text-zinc-500 font-semibold">
        {label}
      </div>
    </div>
  );
}

export default function HomePage() {
  const industriesStat = stats.find(s => s.label === 'Industries') || { value: '15+', label: 'Industries Served' };
  const [activeIndustry, setActiveIndustry] = useState(industries[0]?.name || "Information Technology");

  return (
    <>
      <section className="flex flex-col items-center text-center lg:pt-24 max-w-5xl mx-auto">
        <div className="space-y-8 relative z-10 flex flex-col items-center">
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex flex-col items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] px-6 py-2 text-sm uppercase tracking-[0.3em] text-zinc-400 backdrop-blur-md"
          >
            <span>{siteConfig.tagline}</span>
            <span className="text-[10px] text-white/40 tracking-[0.5em]">{siteConfig.motto}</span>
          </motion.p>
          
          <div className="space-y-5">
            <h1 className="text-5xl font-bold tracking-tight leading-tight text-white sm:text-7xl">
              {"India's Trusted Recruitment, Staffing & Workforce Solutions Partner".split(" ").map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="inline-block mr-[0.2em]"
                >
                  {word === "Recruitment," || word === "Workforce" ? (
                    <span className="text-white border-b border-white/30">
                      {word}
                    </span>
                  ) : word}
                </motion.span>
              ))}
            </h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="max-w-2xl text-lg leading-relaxed text-zinc-400 mx-auto"
            >
              At Techyvibez Career, we help businesses build exceptional teams and empower professionals to discover rewarding career opportunities. We provide end-to-end recruitment, staffing, payroll management, workforce outsourcing, and talent acquisition solutions across diverse industries.
            </motion.p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 relative z-20">
            <MagneticButton className="z-10">
              <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-sm font-bold text-black transition-all hover:bg-zinc-200 hover:scale-[1.02] shadow-[0_0_40px_rgba(255,255,255,0.1)] active:scale-[0.98]">
                Hire Talent
              </Link>
            </MagneticButton>
            <MagneticButton>
              <Link href="/careers" className="inline-flex items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] px-8 py-4 text-sm font-medium text-white transition-all hover:bg-white/[0.06] hover:border-white/20 backdrop-blur-md">
                Find Jobs
              </Link>
            </MagneticButton>
            <MagneticButton>
              <Link href="/quote" className="inline-flex items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] px-8 py-4 text-sm font-medium text-white transition-all hover:bg-white/[0.06] hover:border-white/20 backdrop-blur-md">
                Submit Requirement
              </Link>
            </MagneticButton>
            <MagneticButton>
              <Link href="/contact" className="inline-flex items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] px-8 py-4 text-sm font-medium text-white transition-all hover:bg-white/[0.06] hover:border-white/20 backdrop-blur-md">
                Partner With Us
              </Link>
            </MagneticButton>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-3 w-full">
            {heroCards.map((card, i) => (
              <motion.div 
                key={card.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2 + (i * 0.2) }}
                className="rounded-[24px] border border-white/[0.08] bg-white/[0.02] p-6 text-center backdrop-blur-md hover:border-white/20 transition-all hover:bg-white/[0.04]"
              >
                <p className="text-xl font-semibold text-white">{card.label}</p>
                <p className="mt-2 text-sm text-slate-400">{card.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-40 border-t border-white/[0.08] pt-16 relative overflow-hidden">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 px-6 text-center">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.3em] text-white/40">Trusted By</p>
            <h2 className="mx-auto mt-2 max-w-2xl text-2xl font-medium text-white sm:text-3xl">
              Powering the next generation of industry leaders.
            </h2>
          </div>
          <div className="relative w-full max-w-6xl overflow-hidden py-2 mask-fade-edges">
            <div className="flex shrink-0 animate-marquee items-center gap-8">
              {[...TRUSTED_COMPANIES, ...TRUSTED_COMPANIES].map((company, i) => (
                <div key={`${company.name}-${i}`} className="flex items-center justify-center px-4">
                  <Image
                    src={company.logo}
                    alt={company.name}
                    width={140}
                    height={40}
                    className="object-contain grayscale opacity-80"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-40">
        <div className="space-y-6 max-w-4xl mx-auto text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-white/40">Services</p>
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl leading-tight">Recruitment, staffing, and HR solutions engineered for business growth.</h2>
          <p className="max-w-2xl text-lg text-zinc-400 mx-auto">From executive search to workforce outsourcing, our talent solutions are built to hire better and scale faster.</p>
        </div>

        <div className="mt-16 max-w-3xl mx-auto space-y-6">
          <h3 className="text-sm font-bold text-white/40 uppercase tracking-[0.2em] text-center">Key Offerings</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Recruitment Services", "Permanent Staffing", "Contract Staffing",
              "Payroll Management", "Workforce Outsourcing", "Executive Search",
              "Campus Hiring", "Student Acquisition", "Vendor Management"
            ].map((service, i) => (
              <motion.div
                key={service}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-3 text-zinc-300"
              >
                <span className="flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full border border-white/20 text-[10px] text-white">✓</span>
                <span className="font-medium tracking-tight">{service}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-20 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-3">
          {stats.filter(s => s.label !== 'Industries').map((stat) => (
            <AnimatedCounter key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </div>
      </section>

      <WhyChooseSection />

      <section id="industries" className="mt-40 relative scroll-mt-32 py-20 overflow-hidden">
        {/* Premium Background Effects */}
        <div className="absolute inset-0 -z-20 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.06),transparent_70%)]" />
        
        <motion.div
          animate={{ y: [0, -30, 0], opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] -z-10"
        />

        <div className="max-w-[1400px] mx-auto">
          <HeaderCounter value={industriesStat.value} label={industriesStat.label} />
          
          <div className="flex flex-col items-center text-center mb-20 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="px-4 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] text-[11px] font-bold text-white/70 tracking-[0.2em] backdrop-blur-md"
            >
              🏢 INDUSTRIES WE SERVE
            </motion.div>
            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-6xl max-w-4xl">
              Serving Talent Across Diverse Industries
            </h2>
            <p className="max-w-2xl text-lg text-zinc-400">
              Connecting businesses with top talent across specialized sectors.
            </p>

            {/* Premium Industry Tabs */}
            <div className="flex flex-wrap justify-center gap-2 mt-12 max-w-4xl px-4">
              {industries.map((ind) => (
                <button
                  key={ind.name}
                  onClick={() => setActiveIndustry(ind.name)}
                  className={`px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-300 border ${
                    activeIndustry === ind.name
                      ? "bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                      : "bg-white/5 text-zinc-400 border-white/10 hover:border-white/20 hover:text-white"
                  }`}
                >
                  {ind.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-[24px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry, i) => (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link 
                  href={getIndustryHref(industry)} 
                  className="group block h-full cursor-pointer"
                >
                  <div className="h-full rounded-[24px] border border-white/[0.08] bg-white/[0.03] p-[28px] backdrop-blur-[12px] transition-all duration-300 hover:bg-white/[0.06] hover:border-white/[0.2] hover:-translate-y-2 relative overflow-hidden flex flex-col">
                    <div className="absolute -inset-px bg-gradient-to-br from-blue-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="text-4xl mb-6 transition-transform duration-300 group-hover:scale-110 origin-left">{industry.icon}</div>
                    <h4 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">{industry.name}</h4>
                    <p className="text-sm text-zinc-400 leading-relaxed">{industry.shortDescription}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <EmployersJobSeekersSection />
    </>
  );
}
