function DashboardCard({ title, value, description }) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-soft">
      <div className="text-sm uppercase tracking-[0.2em] text-slate-400">{title}</div>
      <div className="mt-4 text-3xl font-semibold text-white">{value}</div>
      <div className="mt-2 text-sm text-slate-400">{description}</div>
    </div>
  );
}

export default DashboardCard;
