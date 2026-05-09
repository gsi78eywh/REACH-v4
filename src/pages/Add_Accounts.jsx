import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function AddAccounts() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', accessLevel: 'Administrator', assignedSitio: 'Sitio Mangga', password: '' })
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Account created', form)
    navigate('/accounts')
  }
  return (
    <div className="flex-1 flex flex-col min-h-screen">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 px-8 py-4 flex items-center gap-4">
        <Link to="/accounts" className="p-2 hover:bg-slate-100 rounded-full"><span className="material-symbols-outlined">arrow_back</span></Link>
        <h2 className="text-xl font-black tracking-tight">Create System Account</h2>
      </header>
      <div className="flex-1 p-8 flex justify-center items-start">
        <div className="w-full max-w-2xl bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div><label className="text-[10px] font-black uppercase tracking-widest ml-1">First Name</label><input name="firstName" value={form.firstName} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none" /></div>
              <div><label className="text-[10px] font-black uppercase tracking-widest ml-1">Last Name</label><input name="lastName" value={form.lastName} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none" /></div>
            </div>
            <div><label className="text-[10px] font-black uppercase tracking-widest ml-1">Email Address</label><div className="relative"><span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">mail</span><input name="email" type="email" value={form.email} onChange={handleChange} className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none" /></div></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="text-[10px] font-black uppercase tracking-widest ml-1">Access Level</label><select name="accessLevel" value={form.accessLevel} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 appearance-none"><option>Administrator</option><option>Sitio Leader</option></select></div>
              <div><label className="text-[10px] font-black uppercase tracking-widest ml-1">Assigned Sitio</label><select name="assignedSitio" value={form.assignedSitio} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 appearance-none"><option>Sitio Mangga</option><option>Sitio Tambis</option><option>Sitio Lubi</option><option>All Areas</option></select></div>
            </div>
            <div><label className="text-[10px] font-black uppercase tracking-widest ml-1">Temporary Password</label><div className="relative"><span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">lock</span><input name="password" type="password" value={form.password} onChange={handleChange} className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none" /></div><p className="text-[10px] text-slate-400 ml-1">The user will be required to change this upon first login.</p></div>
            <div className="pt-4 flex gap-3"><button type="submit" className="flex-1 bg-primary text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-primary-dark transition-all shadow-lg shadow-primary/20">Register Account</button><Link to="/accounts" className="px-8 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-200 text-center">Cancel</Link></div>
          </form>
        </div>
      </div>
    </div>
  )
}