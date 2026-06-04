import Link from 'next/link';
import { siteConfig } from '@/lib/siteData';
import { Logo } from '@/components/Logo';

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black px-6 py-12 text-zinc-400 backdrop-blur-xl">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-4 lg:gap-8">
        <div className="space-y-4">
          <Logo size="lg" showText={false} className="w-fit" />
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-white">{siteConfig.name}</h2>
            <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 italic">{siteConfig.tagline}</p>
            <p className="text-[9px] uppercase tracking-[0.2em] text-white/20">{siteConfig.motto}</p>
          </div>
          <p className="max-w-sm text-sm leading-6 text-slate-300">
            Recruitment, Staffing, Payroll, and Workforce Solutions division of Techyvibez Private Limited. We bridge the gap between talent and opportunity.
          </p>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">Services</h3>
          <ul className="space-y-3 text-sm text-slate-300">
            <li><Link href="/services">Recruitment</Link></li>
            <li><Link href="/services">Staffing</Link></li>
            <li><Link href="/services">Payroll Management</Link></li>
            <li><Link href="/services">Campus Hiring</Link></li>
            <li><Link href="/services">Student Acquisition</Link></li>
            <li><Link href="/services">Vendor Management</Link></li>
            <li><Link href="/services">Workforce Solutions</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">Resources</h3>
          <ul className="space-y-3 text-sm text-slate-300">
            <li><Link href="/#industries">Industries</Link></li>
            <li><Link href="/careers">Careers</Link></li>
          </ul>
        </div>
        <div className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">Contact Us</h3>
          <div className="space-y-2 text-sm text-slate-300">
            <p className="flex items-center gap-2">📧 <a href={`mailto:${siteConfig.emails.careers}`} className="hover:text-white">{siteConfig.emails.careers}</a></p>
            <p className="flex items-center gap-2">📧 <a href={`mailto:${siteConfig.emails.hr}`} className="hover:text-white">{siteConfig.emails.hr}</a></p>
            <p className="flex items-center gap-2">🌐 <a href={`https://${siteConfig.website}`} target="_blank" className="hover:text-white">{siteConfig.website}</a></p>
          </div>
        </div>
      </div>
      <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-slate-500">
        © 2026 TECHYVIBEZ CAREER. Your strategic partner for talent and growth.
      </div>
    </footer>
  );
}
