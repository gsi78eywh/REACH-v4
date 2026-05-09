import { Link } from 'react-router-dom';

export default function MultiFamilyHousehold() {
  // Mock data – replace with API call later
  const households = [
    {
      id: 'HS-00912',
      location: 'Sitio Mangga',
      purok: 'Purok 5',
      families: 6,
      packs: 3,
      head: 'Ricardo Dela Cruz Sr.',
      residents: 14,
    },
    {
      id: 'HS-01244',
      location: 'Sitio Tambis',
      purok: 'Purok 1',
      families: 4,
      packs: 2,
      head: 'Maria Clara Santos',
      residents: 9,
    },
    {
      id: 'HS-00512',
      location: 'Sitio Mangga',
      purok: 'Purok 2',
      families: 2,
      packs: 1,
      head: 'Pedro Penduko',
      residents: 6,
    },
  ];

  return (
    <div className="p-8 w-full">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/30 flex justify-between items-center">
          <h3 className="text-xs font-black text-slate-700 uppercase tracking-widest">
            Household Density Registry
          </h3>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Sort: High to Low
            </span>
            <span className="material-symbols-outlined text-slate-400 text-sm">sort</span>
          </div>
        </div>

        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                Household ID
              </th>
              <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                Location
              </th>
              <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                Family Count
              </th>
              <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                Relief Eligibility (Ayuda)
              </th>
              <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                Household Head
              </th>
              <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {households.map((hh) => (
              <tr key={hh.id} className="hover:bg-blue-50/30 transition-colors">
                <td className="px-6 py-4 text-sm font-bold text-slate-900">{hh.id}</td>
                <td className="px-6 py-4">
                  <p className="text-sm font-medium text-slate-600">{hh.location}</p>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tighter">
                    {hh.purok}
                  </p>
                </td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-slate-100 text-slate-600 text-[10px] font-black rounded-lg border border-slate-200">
                    {hh.families} FAMILIES
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 px-3 py-1.5 bg-green-50 text-green-700 border border-green-200 rounded-xl">
                      <span className="material-symbols-outlined text-lg">inventory_2</span>
                      <span className="text-xs font-black">{hh.packs} PACKS</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm font-bold text-slate-700">{hh.head}</p>
                  <p className="text-[10px] text-slate-400 font-medium">
                    {hh.residents} Total Residents
                  </p>
                </td>
                <td className="px-6 py-4 text-right">
                  <Link
                    to="/residents/household"
                    className="text-primary font-black text-[10px] uppercase tracking-widest hover:underline transition-all"
                  >
                    View Details
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/30 flex items-center justify-between">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
            End of High Density List
          </p>
        </div>
      </div>
    </div>
  );
}