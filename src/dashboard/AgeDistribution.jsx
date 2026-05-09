import { useState } from 'react';

export default function AgeDistribution({ groups }) {
  const [sitio, setSitio] = useState('All Sitios');
  const maxVal = Math.max(...groups.map(g => g.value));
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div><h3 className="text-lg font-bold">Age Distribution</h3><p className="text-sm text-slate-500">Demographics per Sitio</p></div>
        <select value={sitio} onChange={(e) => setSitio(e.target.value)} className="text-[10px] font-black uppercase tracking-widest border-slate-200 rounded-lg focus:ring-primary focus:border-primary px-2 py-1 bg-slate-50 text-slate-500">
          <option>All Sitios</option>
          <option>Sitio Mangga</option>
          <option>Sitio Riverside</option>
        </select>
      </div>
      <div className="space-y-4">
        {groups.map((group) => (
          <div key={group.label} className="space-y-1">
            <div className="flex justify-between text-xs font-bold"><span className="text-slate-600">{group.label}</span><span className="text-slate-900">{group.value}</span></div>
            <div className="w-full bg-slate-100 rounded-full h-2">
              <div className={`h-full rounded-full bg-${group.color === 'primary' ? 'primary' : group.color}-500`} style={{ width: `${(group.value / maxVal) * 100}%` }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}