export default function GenderCard({ title, value, percent, subtext, trend, color, icon = 'man' }) {
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
      <div className="flex justify-between items-start mb-2">
        <div className={`p-2 bg-${color}-50 text-${color}-600 rounded-lg group-hover:bg-${color}-600 group-hover:text-white transition-colors`}>
          <span className="material-symbols-outlined">{icon}</span>
        </div>
        {percent && <span className={`text-xs font-bold bg-${color}-50 text-${color}-600 px-2 py-1 rounded-full`}>{percent}%</span>}
        {trend && <span className="flex items-center text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full"><span className="material-symbols-outlined text-sm mr-0.5">trending_up</span>{trend}</span>}
      </div>
      <div>
        <p className="text-slate-500 text-xs font-semibold uppercase tracking-wide">{title}</p>
        <h4 className="text-2xl font-bold text-slate-900 mt-1">{value.toLocaleString()}</h4>
        {subtext && <p className="text-slate-400 text-xs mt-1">{subtext}</p>}
        {percent && <div className="w-full bg-slate-100 h-1.5 mt-3 rounded-full overflow-hidden"><div className={`bg-${color}-500 h-full rounded-full`} style={{ width: `${percent}%` }}></div></div>}
      </div>
    </div>
  );
}