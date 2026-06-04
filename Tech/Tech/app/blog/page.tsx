import { blogPosts } from '@/lib/siteData';

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Insights</p>
        <h1 className="text-4xl font-semibold text-white sm:text-5xl">AI, marketing, and growth content for founders and operators.</h1>
        <p className="max-w-3xl text-lg leading-8 text-slate-300">Each post is built to help your digital product land more leads, traffic, and automation efficiency.</p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {blogPosts.map((post) => (
          <article key={post.title} className="section-card">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">{post.category}</p>
            <h2 className="mt-3 text-2xl font-semibold text-white">{post.title}</h2>
            <p className="mt-4 text-slate-300">{post.excerpt}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
