import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function ProfileMenu() {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)
  const buttonRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target) && !buttonRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

  return (
    <div className="p-4 border-t border-slate-200 relative">
      <div
        ref={buttonRef}
        onClick={() => setOpen(!open)}
        className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors group"
      >
        <div
          className="size-9 rounded-full bg-slate-200 bg-cover bg-center border border-slate-100"
          style={{ backgroundImage: "url('https://ui-avatars.com/api/?name=Kapitan+Admin&background=0d59f2&color=fff')" }}
        />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-slate-900 truncate">Kapitan Admin</p>
          <p className="text-xs text-slate-500 truncate font-medium">admin@barangay.gov.ph</p>
        </div>
        <span className="material-symbols-outlined text-slate-400 text-sm">more_vert</span>
      </div>

      {open && (
        <div
          ref={menuRef}
          className="absolute bottom-20 left-4 right-4 bg-white border border-slate-200 rounded-xl shadow-2xl py-2 z-50"
        >
          <Link to="/accounts" className="flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
            <span className="material-symbols-outlined text-slate-400">manage_accounts</span>
            <span className="font-medium">Manage Accounts</span>
          </Link>
          <Link to="/settings" className="flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
            <span className="material-symbols-outlined text-slate-400">settings</span>
            <span className="font-medium">Settings</span>
          </Link>
          <hr className="my-2 border-slate-100" />
          <Link to="/logout" className="flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50">
            <span className="material-symbols-outlined">logout</span>
            <span className="font-bold">Logout</span>
          </Link>
        </div>
      )}
    </div>
  )
}