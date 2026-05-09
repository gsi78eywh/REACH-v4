export default function HouseholdSizeChart({ sizes, avgMembers }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div><h3 className="text-lg font-bold">Household Size</h3><p className="text-sm text-slate-500">Average members per family</p></div>
      </div>
      <div className="flex-1 flex flex-col md:flex-row items-center gap-8 justify-center h-full">
        <div className="relative size-40 rounded-full" style={{ background: `conic-gradient(#0d59f2 0% 45%, #60a5fa 45% 75%, #93c5fd 75% 90%, #e2e8f0 90% 100%)` }}>
          <div className="absolute inset-4 bg-white rounded-full flex flex-col items-center justify-center shadow-inner">
            <span className="text-2xl font-black text-slate-900">{avgMembers}</span>
            <span className="text-[9px] text-slate-400 font-black uppercase tracking-tighter">Avg Members</span>
          </div>
        </div>
        <div className="space-y-2.5 w-full max-w-[180px]">
          {sizes.map((size) => (
            <div key={size.range} className="flex items-center justify-between">
              <div className="flex items-center gap-2"><span className={`size-2.5 rounded-full bg-${size.color}`}></span><span className="text-xs font-bold text-slate-600">{size.range}</span></div>
              <span className="text-xs font-black text-slate-900">{size.percent}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}