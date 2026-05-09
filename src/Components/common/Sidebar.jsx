import { NavLink } from 'react-router-dom'
import ProfileMenu from './ProfileMenu'

const navItems = [
  { path: '/', label: 'Dashboard', icon: 'dashboard' },
  { path: '/sitio', label: 'Residents', icon: 'group' },
  { path: '/map', label: 'Map', icon: 'map' },
  { path: '/events', label: 'Events', icon: 'event' },
]

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r border-slate-200 fixed inset-y-0 left-0 z-50 flex flex-col">
      <div className="p-6 flex items-center gap-3">
        <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
          <span className="material-symbols-outlined text-2xl">account_balance</span>
        </div>
        <div>
          <h1 className="font-bold text-lg leading-tight">REACH</h1>
          <p className="text-slate-500 text-xs font-medium">Admin Portal</p>
        </div>
      </div>
      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`
            }
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <ProfileMenu />
    </aside>
  )
}