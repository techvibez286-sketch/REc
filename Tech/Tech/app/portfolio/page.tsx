import { featuredProjects } from '@/lib/siteData';

export default function PortfolioPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Portfolio</p>
        <h1 className="text-4xl font-semibold text-white sm:text-5xl">Strategic placements and workforce solutions built for organizational scale.</h1>
        <p className="max-w-3xl text-lg leading-8 text-slate-300">Selected case studies across executive search, volume hiring, RPO, and payroll management for global enterprises.</p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {featuredProjects.map((project) => (
          <div key={project.title} className="section-card">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">{project.industry}</p>
                <h2 className="mt-3 text-3xl font-semibold text-white">{project.title}</h2>
              </div>
              <div className="rounded-3xl bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.2em] text-slate-300">Featured</div>
            </div>
            <div className="mt-6 space-y-3 text-slate-300">
              <p>{project.result} through strategic sourcing and professional talent alignment.</p>
              <p className="text-sm text-slate-400">Tech stack: {project.techStack.join(', ')}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-14 rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 text-slate-300">
        <h2 className="text-3xl font-semibold text-white">Case study highlight</h2>
        <p className="mt-4 text-lg leading-8">We design talent journeys that turn candidates into high-performing employees, then manage payroll and compliance through streamlined workforce systems.</p>
      </div>
    </div>
  );
}
