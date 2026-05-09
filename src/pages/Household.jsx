import { Link } from 'react-router-dom';

export default function Household() {
  return (
    <div className="p-8 space-y-8 max-w-[1600px] mx-auto w-full">
      {/* Stats cards row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {/* Relief Readiness */}
        <div className="bg-green-600 p-6 rounded-2xl shadow-lg relative overflow-hidden group transition-all hover:scale-[1.02] border-b-4 border-green-800">
          <div className="relative z-10 flex justify-between items-start">
            <div>
              <p className="text-green-100 text-[10px] font-black uppercase tracking-[0.15em]">Relief Readiness</p>
              <h4 className="text-4xl font-black text-white mt-2">350</h4>
              <p className="text-green-200 text-xs font-bold mt-1 uppercase tracking-tighter">Total Ayuda Packs Needed</p>
            </div>
            <div className="p-3 bg-white/20 text-white rounded-xl backdrop-blur-md border border-white/30 shadow-xl">
              <span className="material-symbols-outlined text-3xl font-bold">inventory_2</span>
            </div>
          </div>
          <div className="mt-4 relative z-10">
            <div className="flex justify-between text-[9px] text-green-100 font-bold mb-1 uppercase">
              <span>Distribution Goal</span>
              <span>100% Prepared</span>
            </div>
            <div className="h-1.5 w-full bg-green-900/30 rounded-full overflow-hidden">
              <div className="h-full bg-white rounded-full w-full shadow-[0_0_8px_rgba(255,255,255,0.5)]"></div>
            </div>
          </div>
          <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-9xl">inventory_2</span>
          </div>
        </div>

        {/* Total Households */}
        <div className="bg-slate-900 p-6 rounded-2xl shadow-lg relative overflow-hidden group transition-all hover:scale-[1.02]">
          <div className="relative z-10 flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Total Households</p>
              <h4 className="text-4xl font-black text-white mt-2">280</h4>
              <p className="text-slate-500 text-xs mt-1">Registered dwellings</p>
            </div>
            <div className="p-3 bg-white/10 text-white rounded-xl backdrop-blur-md">
              <span className="material-symbols-outlined text-3xl">home_work</span>
            </div>
          </div>
          <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-9xl">home_work</span>
          </div>
        </div>

        {/* Multi-Family (link) */}
        <Link to="/multi-family" className="bg-amber-500 p-6 rounded-2xl shadow-lg relative overflow-hidden group transition-all hover:scale-[1.02] cursor-pointer">
          <div className="relative z-10 flex justify-between items-start">
            <div>
              <p className="text-amber-100 text-xs font-bold uppercase tracking-wider">Multi-Family</p>
              <h4 className="text-4xl font-black text-white mt-2">142</h4>
              <p className="text-amber-100/80 text-xs mt-1">Shared dwellings • View List</p>
            </div>
            <div className="p-3 bg-white/20 text-white rounded-xl backdrop-blur-md">
              <span className="material-symbols-outlined text-3xl">diversity_3</span>
            </div>
          </div>
          <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform text-white">
            <span className="material-symbols-outlined text-9xl">diversity_3</span>
          </div>
        </Link>

        {/* Total Families */}
        <div className="bg-teal-600 p-6 rounded-2xl shadow-lg relative overflow-hidden group transition-all hover:scale-[1.02]">
          <div className="relative z-10 flex justify-between items-start">
            <div>
              <p className="text-teal-100 text-xs font-bold uppercase tracking-wider">Total Families</p>
              <h4 className="text-4xl font-black text-white mt-2">1,450</h4>
              <p className="text-teal-200 text-xs mt-1">Distinct family units</p>
            </div>
            <div className="p-3 bg-white/20 text-white rounded-xl backdrop-blur-md">
              <span className="material-symbols-outlined text-3xl">family_restroom</span>
            </div>
          </div>
          <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-9xl">family_restroom</span>
          </div>
        </div>

        {/* Total Population */}
        <div className="bg-blue-600 p-6 rounded-2xl shadow-lg relative overflow-hidden group transition-all hover:scale-[1.02]">
          <div className="relative z-10 flex justify-between items-start">
            <div>
              <p className="text-blue-100 text-xs font-bold uppercase tracking-wider">Total Population</p>
              <h4 className="text-4xl font-black text-white mt-2">5,420</h4>
              <p className="text-blue-200 text-xs mt-1">Total residents</p>
            </div>
            <div className="p-3 bg-white/20 text-white rounded-xl backdrop-blur-md">
              <span className="material-symbols-outlined text-3xl">groups</span>
            </div>
          </div>
          <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-9xl">groups</span>
          </div>
        </div>
      </div>

      {/* Header with search and new household button */}
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-slate-900">Household Listings</h3>
        <div className="flex items-center gap-4">
          {/* Search input (hidden on mobile) */}
          <div className="relative hidden md:block w-64">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <span className="material-symbols-outlined text-xl">search</span>
            </span>
            <input
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              placeholder="Search Household ID..."
              type="text"
            />
          </div>
          <button className="size-10 rounded-full bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-600 border border-slate-200 transition-colors relative">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-2 right-2.5 size-2 bg-red-500 rounded-full border border-white"></span>
          </button>
          <Link
            to="/household/add"
            className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary-dark transition-colors shadow-sm shadow-primary/30"
          >
            <span className="material-symbols-outlined text-lg">add</span>
            <span>New Household</span>
          </Link>
        </div>
      </div>

      {/* Filter button row */}
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
            <span className="material-symbols-outlined text-lg">filter_list</span>
            Filter
          </button>
        </div>
      </div>

      {/* Household cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Card 1: HH-2023-0001 (single family) */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group flex flex-col h-full relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-200">
              <span className="size-1.5 rounded-full bg-green-500"></span> 2 Packs
            </span>
          </div>
          <div className="p-6 border-b border-slate-100">
            <div className="flex flex-col gap-1 mb-3">
              <span className="inline-flex w-fit items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-500">Household ID</span>
              <h4 className="text-xl font-bold text-primary font-mono tracking-tight">HH-2023-0001</h4>
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2 text-slate-600 text-sm">
                <span className="material-symbols-outlined text-lg mt-0.5 text-slate-400">location_on</span>
                <span className="font-medium">#123 Mangga St., Purok 1, Barangay San Isidro</span>
              </div>
            </div>
          </div>
          <div className="p-6 bg-slate-50/50 flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Residing Families</p>
              <Link to="/family/add?hhid=HH-2023-0001" className="flex items-center gap-1 text-[10px] font-bold text-primary hover:text-primary-dark transition-colors">
                <span className="material-symbols-outlined text-sm">add_circle</span>
                ADD FAMILY
              </Link>
            </div>
            <div className="space-y-3 mb-6 flex-1">
              <Link to="/residents/family" className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-200 hover:border-primary/50 hover:shadow-sm transition-all group/item">
                <div className="flex items-center gap-3">
                  <div className="size-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">1</div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-slate-900 group-hover/item:text-primary transition-colors">Dela Cruz Family</p>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">Juan Dela Cruz • 5 members</p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-slate-300 text-lg group-hover/item:text-primary">arrow_forward</span>
              </Link>
            </div>
            <div className="pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-xs text-slate-500 font-medium">Total Residents</span>
                  <span className="text-2xl font-bold text-slate-900 mt-1">9</span>
                </div>
                <Link to="/residents/family" className="text-sm text-primary font-semibold hover:underline">View Details</Link>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: HH-2023-0002 (single family) */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group flex flex-col h-full relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-200">
              <span className="size-1.5 rounded-full bg-green-500"></span> 1 Packs
            </span>
          </div>
          <div className="p-6 border-b border-slate-100">
            <div className="flex flex-col gap-1 mb-3">
              <span className="inline-flex w-fit items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-500">Household ID</span>
              <h4 className="text-xl font-bold text-primary font-mono tracking-tight">HH-2023-0002</h4>
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2 text-slate-600 text-sm">
                <span className="material-symbols-outlined text-lg mt-0.5 text-slate-400">location_on</span>
                <span className="font-medium">#123 Mangga St., Purok 2, Barangay San Isidro</span>
              </div>
            </div>
          </div>
          <div className="p-6 bg-slate-50/50 flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Residing Families</p>
              <Link to="/family/add?hhid=HH-2023-0002" className="flex items-center gap-1 text-[10px] font-bold text-primary hover:text-primary-dark transition-colors">
                <span className="material-symbols-outlined text-sm">add_circle</span>
                ADD FAMILY
              </Link>
            </div>
            <div className="space-y-3 mb-6 flex-1">
              <Link to="/residents/family" className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-200 hover:border-primary/50 hover:shadow-sm transition-all group/item">
                <div className="flex items-center gap-3">
                  <div className="size-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">1</div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-slate-900 group-hover/item:text-primary transition-colors">Reyes Family</p>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">Juan Reyes • 5 members</p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-slate-300 text-lg group-hover/item:text-primary">arrow_forward</span>
              </Link>
            </div>
            <div className="pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-xs text-slate-500 font-medium">Total Residents</span>
                  <span className="text-2xl font-bold text-slate-900 mt-1">9</span>
                </div>
                <Link to="/residents/family" className="text-sm text-primary font-semibold hover:underline">View Details</Link>
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Multi-family example (3 families) */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group flex flex-col h-full relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-200">
              <span className="size-1.5 rounded-full bg-green-500"></span> 2 Packs
            </span>
          </div>
          <div className="p-6 border-b border-slate-100">
            <div className="flex flex-col gap-1 mb-3">
              <span className="inline-flex w-fit items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-500">Household ID</span>
              <h4 className="text-xl font-bold text-primary font-mono tracking-tight">HH-2023-0001</h4>
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2 text-slate-600 text-sm">
                <span className="material-symbols-outlined text-lg mt-0.5 text-slate-400">location_on</span>
                <span className="font-medium">#123 Mangga St., Purok 1, Barangay San Isidro</span>
              </div>
            </div>
          </div>
          <div className="p-6 bg-slate-50/50 flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Residing Families</p>
              <Link to="/family/add?hhid=HH-2023-0001" className="flex items-center gap-1 text-[10px] font-bold text-primary hover:text-primary-dark transition-colors">
                <span className="material-symbols-outlined text-sm">add_circle</span>
                ADD FAMILY
              </Link>
            </div>
            <div className="space-y-3 mb-6 flex-1">
              <Link to="/residents/family" className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-200 hover:border-primary/50 hover:shadow-sm transition-all group/item">
                <div className="flex items-center gap-3">
                  <div className="size-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">1</div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-slate-900 group-hover/item:text-primary transition-colors">Gonzales Family</p>
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-yellow-100 text-yellow-800 border border-yellow-200">Head</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                      <span>Mario Gonzales</span>
                      <span className="text-slate-300">•</span>
                      <span>5 members</span>
                    </div>
                  </div>
                </div>
                <span className="material-symbols-outlined text-slate-300 text-lg group-hover/item:text-primary">arrow_forward</span>
              </Link>
              <Link to="/residents/family" className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-200 hover:border-primary/50 hover:shadow-sm transition-all group/item">
                <div className="flex items-center gap-3">
                  <div className="size-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center text-xs font-bold">2</div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 group-hover/item:text-primary transition-colors">Villanueva Family</p>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                      <span>Elena Villanueva</span>
                      <span className="text-slate-300">•</span>
                      <span>4 members</span>
                    </div>
                  </div>
                </div>
                <span className="material-symbols-outlined text-slate-300 text-lg group-hover/item:text-primary">arrow_forward</span>
              </Link>
              <Link to="/residents/family" className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-200 hover:border-primary/50 hover:shadow-sm transition-all group/item">
                <div className="flex items-center gap-3">
                  <div className="size-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center text-xs font-bold">3</div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 group-hover/item:text-primary transition-colors">Bautista Family</p>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                      <span>Ricardo Bautista</span>
                      <span className="text-slate-300">•</span>
                      <span>5 members</span>
                    </div>
                  </div>
                </div>
                <span className="material-symbols-outlined text-slate-300 text-lg group-hover/item:text-primary">arrow_forward</span>
              </Link>
            </div>
            <div className="pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-xs text-slate-500 font-medium">Total Residents</span>
                  <span className="text-2xl font-bold text-slate-900 mt-1">9</span>
                </div>
                <Link to="/residents/family" className="text-sm text-primary font-semibold hover:underline">View Details</Link>
              </div>
            </div>
          </div>
        </div>

        {/* Card 4: Another multi-family (Fernandez & Torres) */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group flex flex-col h-full relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-200">
              <span className="size-1.5 rounded-full bg-green-500"></span> 2 Packs
            </span>
          </div>
          <div className="p-6 border-b border-slate-100">
            <div className="flex flex-col gap-1 mb-3">
              <span className="inline-flex w-fit items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-500">Household ID</span>
              <h4 className="text-xl font-bold text-primary font-mono tracking-tight">HH-2023-0001</h4>
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2 text-slate-600 text-sm">
                <span className="material-symbols-outlined text-lg mt-0.5 text-slate-400">location_on</span>
                <span className="font-medium">#123 Mangga St., Purok 1, Barangay San Isidro</span>
              </div>
            </div>
          </div>
          <div className="p-6 bg-slate-50/50 flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Residing Families</p>
              <Link to="/family/add?hhid=HH-2023-0001" className="flex items-center gap-1 text-[10px] font-bold text-primary hover:text-primary-dark transition-colors">
                <span className="material-symbols-outlined text-sm">add_circle</span>
                ADD FAMILY
              </Link>
            </div>
            <div className="space-y-3 mb-6 flex-1">
              <Link to="/residents/family" className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-200 hover:border-primary/50 hover:shadow-sm transition-all group/item">
                <div className="flex items-center gap-3">
                  <div className="size-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">1</div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-slate-900 group-hover/item:text-primary transition-colors">Fernandez Family</p>
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-yellow-100 text-yellow-800 border border-yellow-200">Head</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                      <span>Jose Fernandez</span>
                      <span className="text-slate-300">•</span>
                      <span>3 members</span>
                    </div>
                  </div>
                </div>
                <span className="material-symbols-outlined text-slate-300 text-lg group-hover/item:text-primary">arrow_forward</span>
              </Link>
              <Link to="/residents/family" className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-200 hover:border-primary/50 hover:shadow-sm transition-all group/item">
                <div className="flex items-center gap-3">
                  <div className="size-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center text-xs font-bold">2</div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 group-hover/item:text-primary transition-colors">Torres Family</p>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                      <span>Angela Torres</span>
                      <span className="text-slate-300">•</span>
                      <span>5 members</span>
                    </div>
                  </div>
                </div>
                <span className="material-symbols-outlined text-slate-300 text-lg group-hover/item:text-primary">arrow_forward</span>
              </Link>
            </div>
            <div className="pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-xs text-slate-500 font-medium">Total Residents</span>
                  <span className="text-2xl font-bold text-slate-900 mt-1">9</span>
                </div>
                <Link to="/residents/family" className="text-sm text-primary font-semibold hover:underline">View Details</Link>
              </div>
            </div>
          </div>
        </div>

        {/* Additional cards omitted for brevity – you can copy the rest from the HTML if needed */}
      </div>
    </div>
  );
}