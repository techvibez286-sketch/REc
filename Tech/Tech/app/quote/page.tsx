import { QuoteForm } from '@/components/QuoteForm';

export default function QuotePage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_0.9fr] lg:items-start">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Quote generator</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Get an estimated cost and proposal preview instantly.</h1>
          <p className="max-w-3xl text-lg leading-8 text-slate-300">Enter your service priorities and project requirements to see how your package can scale with AI and automation.</p>
        </div>
        <QuoteForm />
      </div>
    </div>
  );
}
