function SubscriptionCard() {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-soft">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm uppercase tracking-[0.2em] text-slate-400">Subscription</div>
          <h2 className="mt-2 text-2xl font-semibold text-white">Pro Plan</h2>
        </div>
        <span className="rounded-2xl bg-emerald-500 px-3 py-2 text-sm font-medium text-slate-950">Active</span>
      </div>
      <p className="mt-4 text-sm text-slate-400">Your plan includes team collaboration, AI features, and custom domains.</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-slate-950 p-4 text-sm">
          <div className="text-slate-400">Sites</div>
          <div className="mt-2 text-xl font-semibold text-white">12</div>
        </div>
        <div className="rounded-2xl bg-slate-950 p-4 text-sm">
          <div className="text-slate-400">Funnels</div>
          <div className="mt-2 text-xl font-semibold text-white">8</div>
        </div>
      </div>
    </div>
  );
}

export default SubscriptionCard;
