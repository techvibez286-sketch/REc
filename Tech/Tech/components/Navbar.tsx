'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks, industries, Industry, getIndustryHref } from '@/lib/siteData';
import { Logo } from '@/components/Logo';
import { Search, ChevronDown, Menu, X } from 'lucide-react';

function IndustryItem({ industry, onClick }: { industry: Industry; onClick?: () => void }) {
  return (
    <Link 
      href={getIndustryHref(industry)} 
      onClick={onClick}
      className="group relative flex cursor-pointer items-center gap-4 rounded-xl p-4 transition-all hover:bg-white/[0.03] border border-transparent hover:border-white/[0.08]"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.05] text-2xl group-hover:bg-white/[0.1] group-hover:scale-105 transition-all duration-300">
        {industry.icon}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-bold text-white mb-0.5 group-hover:text-white transition-colors">
          {industry.name}
        </h4>
        <p className="text-[11px] leading-tight text-zinc-500 group-hover:text-zinc-400 transition-colors line-clamp-1">
          {industry.shortDescription || industry.description}
        </p>
      </div>
    </Link>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isIndustriesOpen, setIsIndustriesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearch] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsIndustriesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filtered industries for search
  const filteredIndustries = industries.filter(i => 
    i.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 border-b ${
        scrolled 
        ? "bg-black/40 backdrop-blur-md border-white/[0.08] py-3" 
        : "bg-transparent border-transparent py-5"
      }`}
    >
      {/* Background Overlay to remove hero/glow bleed */}
      <AnimatePresence>
        {isIndustriesOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsIndustriesOpen(false)}
            className="fixed inset-0 z-[-1] bg-black/60 backdrop-blur-sm h-screen w-screen"
          />
        )}
      </AnimatePresence>

      <div className="mx-auto flex max-w-7xl items-center px-6 lg:px-8">
        <div className="flex flex-1 items-center">
          <Logo size="md" priority />
        </div>

        <nav className="hidden items-center gap-8 md:flex">
            <Link 
              href="/services" 
              className={`text-sm font-medium transition-colors hover:text-white ${
                pathname === "/services" ? "text-white" : "text-slate-400"
              }`}
            >
              Services
            </Link>
            
            {/* Industries Trigger */}
            <div className="relative" ref={dropdownRef}>
              <button 
                onMouseEnter={() => setIsIndustriesOpen(true)}
                onClick={() => setIsIndustriesOpen(!isIndustriesOpen)}
                className={`flex items-center gap-1 text-sm font-medium transition-colors hover:text-white ${
                  isIndustriesOpen ? "text-white" : "text-slate-400"
                }`}
              >
                Industries
                <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isIndustriesOpen ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {isIndustriesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute left-1/2 mt-4 w-[380px] -translate-x-1/2 overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#0B0B0F] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.9)] lg:w-[750px] lg:p-8"
                    onMouseLeave={() => setIsIndustriesOpen(false)}
                  >
                    {/* Search Bar */}
                    <div className="relative mb-8">
                      <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                      <input 
                        type="text" 
                        placeholder="Search industries..." 
                        value={searchQuery}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full rounded-xl border border-white/[0.08] bg-black/50 py-3.5 pl-12 pr-4 text-sm text-white outline-none focus:border-white/20 focus:bg-black/80 transition-all placeholder:text-zinc-600"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-2 lg:grid-cols-2">
                      {filteredIndustries.map((industry, idx) => (
                        <motion.div
                          key={industry.name}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.03 }}
                        >
                          <IndustryItem industry={industry} onClick={() => setIsIndustriesOpen(false)} />
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navLinks.filter(l => l.label !== 'Services').map((item) => (
              <Link 
                key={item.href} 
                href={item.href} 
                className={`text-sm font-medium transition-colors hover:text-white ${
                  pathname === item.href ? "text-white" : "text-slate-400"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

        <div className="flex flex-1 items-center justify-end gap-4">
          <Link href="/contact" className="hidden rounded-full bg-white px-6 py-2 text-sm font-semibold text-black transition hover:bg-slate-200 md:block">
            Hire Talent
          </Link>
          <button 
            className="p-2 text-white md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed inset-0 top-[60px] z-50 overflow-y-auto bg-black p-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              <Link 
                href="/services" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-2xl font-semibold text-white"
              >
                Services
              </Link>

              <div className="space-y-4 border-t border-white/10 pt-6">
                <p className="text-xs uppercase tracking-widest text-slate-500">Industries</p>
                <div className="grid gap-4">
                  {industries.map(i => (
                    <IndustryItem key={i.name} industry={i} onClick={() => setIsMobileMenuOpen(false)} />
                  ))}
                </div>
              </div>

              {navLinks.filter(l => l.label !== 'Services').map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl font-semibold text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
