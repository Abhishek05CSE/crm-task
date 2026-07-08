function WelcomeCard() {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-soft">
      <div className="text-sm uppercase tracking-[0.2em] text-slate-400">Welcome back</div>
      <h1 className="mt-3 text-3xl font-semibold text-white">Build better experiences with KEA.</h1>
      <p className="mt-3 max-w-2xl text-slate-400">
        Manage sites, funnels, courses, and sales from one unified dashboard. Start from templates or import leads using AI-powered tools.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button className="rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400">Create Website</button>
        <button className="rounded-2xl border border-slate-800 px-5 py-3 text-sm text-slate-200 transition hover:border-slate-700">View Reports</button>
      </div>
    </div>
  );
}

export default WelcomeCard;
