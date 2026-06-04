import { caseStudies } from '@/lib/siteData';

export default function CaseStudiesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Case studies</p>
        <h1 className="text-4xl font-semibold text-white sm:text-5xl">Real outcomes from real product launches.</h1>
        <p className="max-w-3xl text-lg leading-8 text-slate-300">Each project is structured around problem, solution, and measurable result to improve conversion and credibility.</p>
      </div>
      <div className="mt-12 grid gap-6">
        {caseStudies.map((item, index) => (
          <div key={`${item.challenge}-${index}`} className="section-card">
            <div className="grid gap-4 sm:grid-cols-3 sm:items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Challenge</p>
                <p className="mt-3 text-xl font-semibold text-white">{item.challenge}</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Solution</p>
                <p className="mt-3 text-white/80">{item.solution}</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Results</p>
                <p className="mt-3 text-white/80">{item.results}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
