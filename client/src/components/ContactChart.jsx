import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
  { name: 'Organic', value: 45 },
  { name: 'Paid', value: 30 },
  { name: 'Referral', value: 25 },
];
const COLORS = ['#60a5fa', '#34d399', '#fbbf24'];

function ContactChart() {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-soft">
      <div className="mb-4 text-sm uppercase tracking-[0.2em] text-slate-400">Recent Contacts</div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" innerRadius={52} outerRadius={88} paddingAngle={4}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155' }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ContactChart;
