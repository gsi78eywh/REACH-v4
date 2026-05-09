import { Link } from 'react-router-dom';

export default function Sitio() {
  // Data for the six location cards
  const locations = [
    {
      name: "Purok 1 - Centro",
      type: "Business District",
      residents: 450,
      households: 112,
      share: 7.6,
      image: "https://via.placeholder.com/300?text=Centro",
    },
    {
      name: "Purok 2 - Hillside",
      type: "Residential Area",
      residents: 320,
      households: 85,
      share: 5.4,
      image: "https://via.placeholder.com/300?text=Hillside",
    },
    {
      name: "Purok 4 - Riverside",
      type: "Mixed Use Zone",
      residents: 1296,
      households: 340,
      share: 22.0,
      image: "https://via.placeholder.com/300?text=Riverside",
      isMostPopulated: true,
    },
    {
      name: "Tulip St.",
      type: "Subdivision Area",
      residents: 185,
      households: 42,
      share: 3.1,
      image: "https://via.placeholder.com/300?text=Tulip",
    },
    {
      name: "Maharlika Village",
      type: "Gated Community",
      residents: 512,
      households: 128,
      share: 8.7,
      image: "https://via.placeholder.com/300?text=Maharlika",
    },
    {
      name: "Purok 3 - Market",
      type: "Commercial Zone",
      residents: 890,
      households: 215,
      share: 15.1,
      image: "https://via.placeholder.com/300?text=Market",
    },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Summary Stats */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 p-6 rounded-2xl shadow-lg">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-xs font-bold uppercase">Total Households</p>
              <h4 className="text-4xl font-black text-white mt-2">1,245</h4>
              <p className="text-slate-500 text-xs mt-1">Registered dwellings</p>
            </div>
            <div className="p-3 bg-white/10 rounded-xl">
              <span className="material-symbols-outlined text-3xl text-white">home_work</span>
            </div>
          </div>
        </div>
        <div className="bg-teal-600 p-6 rounded-2xl shadow-lg">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-teal-100 text-xs font-bold uppercase">Multi-Family Households</p>
              <h4 className="text-4xl font-black text-white mt-2">244</h4>
              <p className="text-teal-200 text-xs mt-1">Homes with multiple families</p>
            </div>
            <div className="p-3 bg-white/20 rounded-xl">
              <span className="material-symbols-outlined text-3xl text-white">location_city</span>
            </div>
          </div>
        </div>
        <div className="bg-blue-600 p-6 rounded-2xl shadow-lg">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-blue-100 text-xs font-bold uppercase">Total Population</p>
              <h4 className="text-4xl font-black text-white mt-2">5,892</h4>
              <p className="text-blue-200 text-xs mt-1">Total residents in REACH</p>
            </div>
            <div className="p-3 bg-white/20 rounded-xl">
              <span className="material-symbols-outlined text-3xl text-white">groups</span>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Grid Header */}
      <div className="flex flex-col sm:flex-row justify-between items-end sm:items-center gap-4 border-b pb-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900">Sitio</h3>
          <p className="text-slate-500 text-sm">Select a location to view detailed resident lists.</p>
        </div>
        <div className="relative w-full sm:w-72">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
          <input
            className="w-full pl-10 pr-4 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary"
            placeholder="Search location..."
            type="text"
          />
        </div>
      </div>

      {/* Location Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {locations.map((loc, idx) => (
          <Link
            key={idx}
            to="/residents/household"
            className={`group bg-white rounded-xl border ${
              loc.isMostPopulated ? "border-2 border-gold/40 hover:border-gold" : "border-slate-200 hover:border-primary"
            } hover:shadow-lg transition-all cursor-pointer overflow-hidden flex flex-col h-full relative`}
          >
            {loc.isMostPopulated && (
              <div className="absolute top-2 right-2 z-10 bg-gold text-slate-900 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm uppercase">
                Most Populated
              </div>
            )}
            <div className="h-24 bg-cover bg-center relative" style={{ backgroundImage: `url(${loc.image})` }}>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute bottom-3 left-4">
                <h4 className="text-white font-bold text-lg">{loc.name}</h4>
                <p className="text-white/80 text-xs">{loc.type}</p>
              </div>
            </div>
            <div className="p-5 flex-1 flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Residents</p>
                  <p className="text-lg font-bold flex items-center gap-1">
                    {loc.residents.toLocaleString()}
                    <span className="material-symbols-outlined text-primary text-base">person</span>
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Households</p>
                  <p className="text-lg font-bold flex items-center gap-1">
                    {loc.households.toLocaleString()}
                    <span className="material-symbols-outlined text-gold-dark text-base">home</span>
                  </p>
                </div>
              </div>
              <div className="mt-auto">
                <div className="flex justify-between text-xs text-slate-500 mb-1.5">
                  <span>Population Share</span>
                  <span className="font-medium text-primary">{loc.share}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${loc.isMostPopulated ? "bg-gold" : "bg-primary"}`}
                    style={{ width: `${loc.share}%` }}
                  />
                </div>
              </div>
            </div>
          </Link>
        ))}

        {/* Add New Location placeholder */}
        <Link
          to="/sitio/add"
          className="bg-slate-50 rounded-xl border border-dashed border-slate-300 hover:border-primary hover:bg-slate-100 transition-all cursor-pointer flex flex-col items-center justify-center p-8 min-h-[250px]"
        >
          <div className="w-16 h-16 rounded-full bg-slate-200 flex items-center justify-center mb-4 text-slate-400">
            <span className="material-symbols-outlined" style={{ fontSize: 32 }}>add_location_alt</span>
          </div>
          <p className="text-slate-900 font-semibold text-base">Add New Location</p>
          <p className="text-slate-500 text-sm text-center mt-2">Create a new Purok or Street entry</p>
        </Link>
      </div>
    </div>
  );
}