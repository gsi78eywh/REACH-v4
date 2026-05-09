import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function AddFamily() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ surname: '', headName: '' })
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Family added', form)
    navigate('/residents/family')
  }
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="p-6 border-b bg-slate-50/50"><div className="flex gap-4"><button onClick={() => navigate(-1)} className="size-8 flex items-center justify-center rounded-full hover:bg-slate-200"><span className="material-symbols-outlined">arrow_back</span></button><div><h2 className="text-xl font-bold">Add New Family</h2><p className="text-xs text-slate-500 uppercase">Linking to HH-2023-0001</p></div></div></div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div><label className="block text-xs font-bold uppercase mb-1">Family Surname</label><input name="surname" value={form.surname} onChange={handleChange} placeholder="e.g., Garcia Family" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" /></div>
          <div><label className="block text-xs font-bold uppercase mb-1">Head of Family</label><input name="headName" value={form.headName} onChange={handleChange} placeholder="Full name of family head" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" /></div>
          <div className="pt-4"><button type="submit" className="w-full py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark shadow-lg shadow-primary/20">Register Family</button><button type="button" onClick={() => navigate(-1)} className="w-full py-3 text-slate-500 font-semibold hover:text-slate-700 text-sm mt-2">Cancel</button></div>
        </form>
      </div>
    </div>
  )
}