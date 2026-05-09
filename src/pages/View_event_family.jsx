import { Link, useParams, useLocation } from 'react-router-dom'
import { useState } from 'react'

export default function ViewEventFamily() {
  const { id } = useParams()
  const location = useLocation()
  const params = new URLSearchParams(location.search)
  const sitioName = params.get('sitio') || 'Sitio Mangga'

  // Mock families data – replace with API call
  const [families] = useState([
    { id: 'FAM-001', name: 'Abellana, Roberto P.', sms: 'SENT', claim: 'Claimed', packs: 2 },
    { id: 'FAM-002', name: 'Garces, Elena S.', sms: 'SENT', claim: 'Waiting', packs: 1 },
    { id: 'FAM-003', name: 'Mendoza, Danilo T.', sms: 'PENDING', claim: 'Waiting', packs: 1 },
    { id: 'FAM-004', name: 'Sotto, Maria L.', sms: 'SENT', claim: 'Claimed', packs: 2 },
  ])

  const totalFamilies = families.length
  const smsSent = families.filter(f => f.sms === 'SENT').length
  const claimed = families.filter(f => f.claim === 'Claimed').length

  return (
    <div className="flex-1 flex flex-col min-h-screen">
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40 px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link to={`/events/${id}`} className="p-1.5 hover:bg-slate-100 rounded-full transition-colors">
            <span className="material-symbols-outlined text-slate-600 text-xl">arrow_back</span>
          </Link>
          <div>
            <h2 className="text-base md:text-lg font-black text-slate-900">{sitioName} – Distribution List</h2>
            <p className="text-[10px] text-slate-500 font-medium hidden md:block">Family claims tracking</p>
          </div>
        </div>
        <div className="relative flex-1 max-w-[200px] md:max-w-xs">
          <span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 text-lg">search</span>
          <input 
            type="text" 
            placeholder="Search family..." 
            className="w-full pl-9 pr-3 py-1.5 bg-slate-100 border border-slate-200/50 rounded-lg text-[13px] outline-none focus:bg-white focus:border-primary transition-all"
          />
        </div>
      </header>

      <div className="p-4 space-y-4">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-center gap-3 shadow-sm">
            <span className="material-symbols-outlined text-green-600 bg-green-50 p-2 rounded-lg text-lg">sms</span>
            <div>
              <p className="text-[9px] font-black text-slate-400 uppercase leading-none">SMS Sent</p>
              <p className="text-sm font-black text-slate-900">{smsSent}<span className="text-[10px] text-slate-400">/{totalFamilies}</span></p>
            </div>
          </div>
          <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-center gap-3 shadow-sm">
            <span className="material-symbols-outlined text-primary bg-primary/5 p-2 rounded-lg text-lg">inventory_2</span>
            <div>
              <p className="text-[9px] font-black text-slate-400 uppercase leading-none">Claims</p>
              <p className="text-sm font-black text-slate-900">{claimed}<span className="text-[10px] text-slate-400">/{totalFamilies}</span></p>
            </div>
          </div>
        </div>

        {/* Families Table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[500px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest">Resident</th>
                  <th className="px-2 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">SMS</th>
                  <th className="px-2 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Claim</th>
                  <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {families.map((family) => (
                  <tr key={family.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="font-bold text-slate-900 text-[13px] leading-tight">{family.name}</div>
                      <div className="text-[10px] text-slate-400 font-medium">{family.id} • {family.packs} {family.packs === 1 ? 'pack' : 'packs'}</div>
                    </td>
                    <td className="px-2 py-3 text-center">
                      <span className={`text-[10px] font-black ${family.sms === 'SENT' ? 'text-green-600' : 'text-orange-500'}`}>
                        {family.sms}
                      </span>
                    </td>
                    <td className="px-2 py-3 text-center">
                      {family.claim === 'Claimed' ? (
                        <span className="px-2 py-0.5 bg-green-600 text-white text-[9px] font-black rounded uppercase">Claimed</span>
                      ) : (
                        <span className="text-[10px] font-black text-slate-300">WAITING</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {family.claim === 'Claimed' ? (
                        <Link to={`/proof/${family.id}`} className="text-primary font-black text-[10px] uppercase tracking-wider hover:underline">
                          Proof
                        </Link>
                      ) : (
                        <Link 
                          to={`/proof/take?family=${encodeURIComponent(family.name)}&packs=${family.packs}`} 
                          className="px-3 py-1.5 bg-primary text-white text-[10px] font-black rounded-lg hover:bg-primary-dark transition shadow-sm"
                        >
                          Process
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="text-center text-[10px] text-slate-400 font-medium italic pt-2">
          Showing {families.length} families • Swipe table horizontally if needed
        </p>
      </div>
    </div>
  )
}