export default function StatCard({ title, value, subtext, goal, progress, bgColor, icon, link }) {
  const CardContent = () => (
    <div className={`${bgColor} p-6 rounded-2xl shadow-lg relative overflow-hidden group hover:scale-[1.02] transition-all`}>
      <div className="relative z-10 flex justify-between items-start">
        <div>
          <p className="text-white/80 text-[10px] font-black uppercase tracking-[0.15em]">{title}</p>
          <h4 className="text-4xl font-black text-white mt-2">{value.toLocaleString()}</h4>
          <p className="text-white/60 text-xs font-bold mt-1 uppercase tracking-tighter">{subtext}</p>
        </div>
        <div className="p-3 bg-white/20 text-white rounded-xl backdrop-blur-md border border-white/30 shadow-xl">
          <span className="material-symbols-outlined text-3xl">{icon}</span>
        </div>
      </div>
      {goal && (
        <div className="mt-4 relative z-10">
          <div className="flex justify-between text-[9px] text-white/80 font-bold mb-1 uppercase">
            <span>Distribution Goal</span>
            <span>{goal}</span>
          </div>
          <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
            <div className="h-full bg-white rounded-full" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      )}
      <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform">
        <span className="material-symbols-outlined text-9xl">{icon}</span>
      </div>
    </div>
  );
  return link ? <a href={link} className="block cursor-pointer"><CardContent /></a> : <CardContent />;
}