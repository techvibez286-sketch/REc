export default function AdminPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Admin Dashboard</p>
        <h1 className="text-4xl font-semibold text-white sm:text-5xl">Lead management and inquiry tracking in one place.</h1>
        <p className="max-w-3xl text-lg leading-8 text-slate-300">View new leads, contact requests, quotes, and CRM lead status in a clean dashboard experience.</p>
      </div>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {['New Leads', 'Contact Requests', 'Quotes'].map((card) => (
          <div key={card} className="section-card">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">{card}</p>
            <p className="mt-4 text-4xl font-semibold text-white">{card === 'Quotes' ? '14' : card === 'New Leads' ? '22' : '18'}</p>
            <p className="mt-3 text-slate-300">Recent activity and status updates for your team.</p>
          </div>
        ))}
      </div>
      <div className="mt-14 rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-violet-300">CRM pipeline</p>
            <p className="mt-3 text-white">New, Contacted, Proposal Sent, Closed</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-6 text-slate-300">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Lead Status</p>
            <ul className="mt-4 space-y-2">
              {['New', 'Contacted', 'Proposal Sent', 'Closed'].map((status) => (
                <li key={status} className="flex items-center gap-3 text-sm">
                  <span className="h-2.5 w-2.5 rounded-full bg-violet-400" />
                  {status}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
