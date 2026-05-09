import { Link } from 'react-router-dom';

export default function Family() {
  const members = [
    { name: 'Juan Dela Cruz', role: 'Head of Family', age: 45, occupation: 'Driver', avatar: 'https://ui-avatars.com/api/?name=Juan+Dela+Cruz' },
    { name: 'Maria Santos', role: 'Spouse', age: 42, occupation: 'Teacher', avatar: 'https://ui-avatars.com/api/?name=Maria+Santos' },
    // ... other members
  ];

  return (
    <div className="p-6 md:p-8 space-y-8 max-w-[1600px] mx-auto w-full">
      {/* Relief status banner */}
      <div className="bg-green-500 rounded-xl p-4 flex justify-between shadow-lg relative overflow-hidden">
        <span className="material-symbols-outlined absolute -right-2 -bottom-2 text-white/10 text-7xl">inventory_2</span>
        <div className="flex gap-4 z-10">
          <div className="size-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30">
            <span className="material-symbols-outlined text-3xl">inventory_2</span>
          </div>
          <div>
            <p className="text-[10px] font-black text-green-100 uppercase">Relief Distribution Status</p>
            <h4 className="text-xl font-black text-white mt-1">Qualified for 2 Ayuda Packs</h4>
          </div>
        </div>
        <Link to="/eligibility/1/edit" className="size-10 bg-white/20 hover:bg-white/30 text-white rounded-lg flex items-center justify-center">
          <span className="material-symbols-outlined text-xl">edit</span>
        </Link>
      </div>

      {/* Family Information grid – responsive */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b bg-slate-50/50 flex justify-between flex-wrap gap-2">
          <h3 className="font-bold text-lg flex gap-2 items-center">
            <span className="material-symbols-outlined text-primary">diversity_3</span>
            Family Information
          </h3>
          <div className="flex gap-2 items-center flex-wrap">
            <span className="inline-flex px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200 uppercase">
              ID: FAM-2023-0042
            </span>
            <button className="text-slate-400 hover:text-primary">
              <span className="material-symbols-outlined text-xl">edit</span>
            </button>
            <Link to="/member/add" className="flex gap-2 bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-sm shadow-primary/30">
              <span className="material-symbols-outlined text-lg">add</span>
              Add Member
            </Link>
          </div>
        </div>
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Head of Family</p>
            <p className="text-lg font-semibold text-slate-900">Juan Dela Cruz</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Address</p>
            <div className="flex gap-1">
              <span className="material-symbols-outlined text-slate-400 text-base mt-0.5">location_on</span>
              <p className="text-sm text-slate-900 break-words">#123 Mangga St., Purok 1, Barangay San Isidro</p>
            </div>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Household Income</p>
            <p className="text-lg font-semibold text-slate-900">₱ 25,000 - ₱ 35,000 / mo</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Total Members</p>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-slate-900">5</span>
              <span className="text-xs text-slate-500 uppercase font-black">individuals</span>
            </div>
          </div>
        </div>
      </div>

      {/* Family Members section */}
      <div className="mt-8">
        <div className="flex justify-between mb-6 flex-wrap gap-2">
          <h3 className="text-xl font-bold text-slate-900">Family Members</h3>
          <button className="flex gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
            <span className="material-symbols-outlined text-lg">print</span>
            Print Info
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {members.map((m, idx) => (
            <div key={idx} className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
              <div className={`absolute top-0 left-0 w-full h-1 ${idx === 0 ? 'bg-primary' : 'bg-yellow-400'}`}></div>
              <div className="p-6 pb-4 flex flex-col items-center text-center">
                <div className="absolute top-4 right-4">
                  <button className="text-slate-300 hover:text-primary p-1 rounded hover:bg-slate-100">
                    <span className="material-symbols-outlined text-lg">edit</span>
                  </button>
                </div>
                <div
                  className="size-20 rounded-full border-4 border-slate-100 bg-cover bg-center mb-3 shadow-sm"
                  style={{ backgroundImage: `url(${m.avatar})` }}
                ></div>
                <h4 className="text-lg font-bold text-slate-900">{m.name}</h4>
                <span
                  className={`inline-flex px-2 py-0.5 rounded text-xs font-semibold mt-1 mb-4 border ${
                    idx === 0
                      ? 'bg-primary/10 text-primary border-primary/20'
                      : 'bg-yellow-50 text-yellow-700 border-yellow-200'
                  }`}
                >
                  {m.role}
                </span>
                <div className="w-full space-y-2 text-left bg-slate-50 rounded-lg p-3 border border-slate-100">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Age</span>
                    <span className="font-medium text-slate-900">{m.age} yrs</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Occupation</span>
                    <span className="font-medium text-slate-900">{m.occupation}</span>
                  </div>
                </div>
              </div>
              <div className="px-6 py-3 border-t border-slate-100 bg-slate-50/50 flex justify-center">
                <Link to="/residents/member" className="text-sm font-medium text-primary flex gap-1">
                  View Full Profile <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}