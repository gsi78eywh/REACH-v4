import { useNavigate, useParams } from 'react-router-dom'
import { useState } from 'react'

export default function EditEligibility() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [packs, setPacks] = useState(2)
  const [reason, setReason] = useState('')
  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(`Updated eligibility for ${id}`, { packs, reason })
    navigate(-1)
  }
  return (
    <div className="max-w-xl mx-auto py-20 px-6">
      <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-slate-500 hover:text-primary mb-8 group"><span className="material-symbols-outlined text-sm transition-transform group-hover:-translate-x-1">arrow_back</span><span className="text-xs font-black uppercase tracking-widest">Back to Profile</span></button>
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        <div className="p-8 bg-slate-900 text-white relative overflow-hidden"><span className="material-symbols-outlined absolute -right-4 -bottom-4 text-white/10 text-9xl">inventory_2</span><div className="relative z-10"><p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Secretary Module</p><h2 className="text-2xl font-black mt-1">Edit Ayuda Eligibility</h2></div></div>
        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-2xl border border-blue-100"><div className="size-12 rounded-xl bg-blue-600 flex items-center justify-center text-white"><span className="material-symbols-outlined">family_restroom</span></div><div><p className="text-sm font-bold text-slate-900">Dela Cruz Family</p><p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">ID: FAM-2023-0042</p></div></div>
          <div className="space-y-3"><label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Assigned Relief Packs</label><div className="relative"><span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">inventory_2</span><input type="number" value={packs} onChange={(e) => setPacks(parseInt(e.target.value))} min="0" className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none text-lg font-black" /></div><p className="text-[10px] text-slate-400 font-medium italic ml-1">* Note: System default is 1 pack per registered family unit.</p></div>
          <div className="space-y-3"><label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Reason for Override</label><textarea rows="3" value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g., Household includes senior citizen unit or PWD..." className="w-full px-4 py-4 rounded-2xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none text-sm font-medium"></textarea></div>
          <div className="flex flex-col gap-3 pt-4"><button type="submit" className="w-full bg-green-500 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-green-600 transition-all shadow-lg shadow-green-500/20">Update Eligibility</button><button type="button" onClick={() => navigate(-1)} className="w-full text-center py-4 text-slate-400 font-bold text-xs uppercase tracking-widest hover:text-slate-600">Cancel Changes</button></div>
        </form>
      </div>
    </div>
  )
}