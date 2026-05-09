export default function RecentResidentsTable({ residents }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500 font-semibold">
            <tr><th className="px-6 py-4">Name</th><th className="px-6 py-4">Age</th><th className="px-6 py-4">Gender</th><th className="px-6 py-4">Voter Status</th><th className="px-6 py-4 text-right">Action</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {residents.map((r, idx) => (
              <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-3"><div className="flex items-center gap-3"><div className="size-9 rounded-full bg-slate-200 bg-cover bg-center" style={{ backgroundImage: `url(${r.avatar})` }} /><div><p className="text-sm font-semibold">{r.name}</p><p className="text-xs text-slate-500">{r.address}</p></div></div></td>
                <td className="text-sm font-medium">{r.age}</td>
                <td><span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${r.gender === 'Male' ? 'bg-blue-50 text-blue-700 border-blue-100' : 'bg-pink-50 text-pink-700 border-pink-100'} border`}>{r.gender}</span></td>
                <td><span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${r.voterStatus === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-slate-100 text-slate-600 border-slate-200'} border`}><span className={`size-1.5 rounded-full ${r.voterStatus === 'Active' ? 'bg-emerald-500' : 'bg-slate-400'}`}></span>{r.voterStatus}</span></td>
                <td className="text-right"><button className="text-slate-400 hover:text-primary p-1 rounded-md hover:bg-slate-100"><span className="material-symbols-outlined text-xl">visibility</span></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}