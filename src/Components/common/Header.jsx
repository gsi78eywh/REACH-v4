export default function Header() {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 px-8 py-4 flex items-center justify-between">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Analytics Overview</h2>
        <p className="hidden md:block text-sm text-slate-500">Real-time Barangay Statistics</p>
      </div>
      <div className="md:hidden size-9 rounded-full bg-slate-200 border-2 border-white shadow-sm" 
           style={{ backgroundImage: "url('https://ui-avatars.com/api/?name=Kapitan+Admin&background=0d59f2&color=fff')", backgroundSize: 'cover' }}>
      </div>
    </header>
  )
}