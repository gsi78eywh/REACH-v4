import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function Accounts() {
  const [accounts] = useState([
    { name: 'Kapitan Antonio', email: 'antonio@barangay.gov', role: 'Administrator', status: 'Active', lastLogin: '2 mins ago', avatar: 'https://ui-avatars.com/api/?name=Kapitan+Antonio&background=0d59f2&color=fff' },
    { name: 'Maria Clara', email: 'maria.c@barangay.gov', role: 'Sitio Leader (PATAG)', status: 'Active', lastLogin: '1 hour ago', avatar: 'https://ui-avatars.com/api/?name=Maria+Clara&background=facc15&color=fff' },
  ])
  return (
    <div>
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 px-8 py-4 flex items-center justify-between">
        <div><h2 className="text-xl font-black tracking-tight">System Accounts</h2><p className="text-[10px] font-bold uppercase tracking-widest mt-0.5">Admin & Staff Management</p></div>
        <Link to="/accounts/add" className="px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary-dark text-[10px] font-black uppercase tracking-wider transition-all shadow-md shadow-primary/10 flex items-center gap-2"><span className="material-symbols-outlined text-sm">person_add</span> Create New Account</Link>
      </header>
      <div className="p-8 w-full">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
            <h3 className="text-xs font-black uppercase tracking-widest">Active Users</h3>
            <div className="relative"><span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">search</span><input type="text" placeholder="Search account..." className="pl-9 pr-4 py-1.5 bg-white border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none w-64" /></div>
          </div>
          <table className="w-full text-left border-collapse">
            <thead><tr className="bg-slate-50/50"><th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest">User Profile</th><th>Role</th><th>Status</th><th>Last Login</th><th className="text-right">Actions</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {accounts.map((acc, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-6 py-4"><div className="flex items-center gap-3"><div className="size-10 rounded-full bg-slate-100 border-2 border-white shadow-sm overflow-hidden"><img src={acc.avatar} className="w-full h-full object-cover" /></div><div><p className="text-sm font-bold">{acc.name}</p><p className="text-[10px] text-slate-500 font-medium">{acc.email}</p></div></div></td>
                  <td><span className={`px-2.5 py-1 text-[10px] font-black uppercase rounded-lg border ${acc.role === 'Administrator' ? 'bg-blue-50 text-primary border-blue-100' : 'bg-orange-50 text-orange-600 border-orange-100'}`}>{acc.role}</span></td>
                  <td><div className="flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-green-500"></span><span className="text-xs font-bold">{acc.status}</span></div></td>
                  <td><p className="text-xs font-medium">{acc.lastLogin}</p></td>
                  <td className="text-right"><div className="flex justify-end gap-2"><button className="p-1.5 text-slate-400 hover:text-primary hover:bg-white rounded-md border border-transparent hover:border-slate-200"><span className="material-symbols-outlined text-lg">edit</span></button><button className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-white rounded-md border border-transparent hover:border-slate-200"><span className="material-symbols-outlined text-lg">lock</span></button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}