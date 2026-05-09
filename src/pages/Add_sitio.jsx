import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function AddSitio() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ sitio_name: '', description: '' })
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Sitio added', form)
    navigate('/sitio')
  }
  return (
    <div className="flex-1 overflow-y-auto h-screen">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 px-8 py-5 flex justify-between"><div><nav className="flex gap-2 text-xs font-medium text-slate-400 mb-1"><a href="/sitio" className="hover:text-primary">Sitio Management</a><span className="material-symbols-outlined text-sm">chevron_right</span><span className="text-slate-600">Add New Sitio</span></nav><h2 className="text-2xl font-bold tracking-tight">Add New Sitio</h2></div><button onClick={() => navigate(-1)} className="px-4 py-2 border border-slate-200 hover:bg-slate-50 rounded-lg text-sm font-semibold">Cancel</button></header>
      <div className="p-8 max-w-3xl mx-auto"><form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"><div className="p-8 space-y-6"><h3 className="text-lg font-bold flex gap-2"><span className="material-symbols-outlined text-primary">info</span>Sitio Details</h3><div><label className="block text-sm font-bold mb-1">Sitio Name</label><input name="sitio_name" value={form.sitio_name} onChange={handleChange} placeholder="e.g. Purok 7 - Riverside" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" /></div><div><label className="block text-sm font-bold mb-1">Description (Optional)</label><textarea name="description" rows="3" value={form.description} onChange={handleChange} placeholder="Brief details about the location..." className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"></textarea></div></div><div className="px-8 py-5 border-t border-slate-200 flex justify-end gap-3"><button type="reset" className="px-6 py-2.5 text-sm font-bold text-slate-500 hover:text-slate-700">Reset Form</button><button type="submit" className="flex gap-2 px-8 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-lg text-sm font-bold shadow-md"><span className="material-symbols-outlined text-xl">save</span>Save Sitio</button></div></form></div>
    </div>
  )
}