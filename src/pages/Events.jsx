import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function Events() {
  const [events] = useState([
    {
      id: 1,
      title: "Post-Typhoon Distribution",
      date: "Nov 02, 2026",
      time: "01:00 PM",
      location: "Barangay Covered Court",
      sitios: ["Sitio Mangga", "Sitio Tambis", "Sitio Riverside"],
      image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80",
      type: "Relief Goods",
    },
    {
      id: 2,
      title: "Fire Drill & Evacuation",
      date: "Nov 15, 2026",
      time: "09:00 AM",
      location: "Barangay Plaza",
      sitios: ["Sitio Mangga", "Sitio Lawis", "Sitio Riverside"],
      image: "https://images.unsplash.com/photo-1605807647740-9a1f0dc74ff1?auto=format&fit=crop&w=800&q=80",
      type: "Drill",
    },
  ]);

  const [activeFilter, setActiveFilter] = useState("all");

  return (
    <div className="p-8 max-w-7xl mx-auto w-full">
      {/* Header with title and create button */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 leading-tight">Disaster Events</h2>
          <nav className="flex items-center gap-2 text-xs font-medium text-slate-400 mt-1">
            <span>Home</span>
            <span className="material-symbols-outlined text-sm">chevron_right</span>
            <span className="text-primary/80 font-semibold">Resilience & Events</span>
          </nav>
        </div>
        <Link
          to="/events/add"
          className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg text-sm font-bold transition shadow-sm shadow-primary/20 w-fit"
        >
          <span className="material-symbols-outlined text-lg">emergency_share</span>
          Create Emergency Event
        </Link>
      </div>

      {/* Filter & Search Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-2 bg-white p-1 rounded-xl border border-slate-200 w-fit">
          {["all", "drills", "relief"].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeFilter === filter
                  ? "bg-slate-900 text-white shadow-sm"
                  : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              {filter === "all" ? "All Activities" : filter === "drills" ? "Drills" : "Relief Ops"}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
          <input
            type="text"
            placeholder="Search disaster events..."
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
        </div>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {events.map((event) => (
          <Link
            key={event.id}
            to={`/events/${event.id}`}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden group hover:border-primary/40 hover:shadow-xl transition-all block"
          >
            <div className="h-40 bg-slate-900 relative overflow-hidden">
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="px-3 py-1 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-full">
                  {event.type}
                </span>
                <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest rounded-full border border-white/20">
                  {event.sitios.length} Sitios
                </span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 text-primary font-bold text-xs mb-2">
                <span className="material-symbols-outlined text-sm">inventory_2</span>
                <span>{event.date} • {event.time}</span>
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 mb-2 group-hover:text-primary transition-colors">
                {event.title}
              </h3>
              <p className="text-sm text-slate-500 line-clamp-2 mb-4">
                {event.type === "Relief Goods"
                  ? "Distribution of emergency food packs and hygiene kits for households affected by recent flooding."
                  : "Community fire drill and earthquake evacuation simulation. All residents urged to participate."}
              </p>
              <div className="mb-5">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Target Coverage:</p>
                <div className="flex flex-wrap gap-1.5">
                  {event.sitios.map((sitio, idx) => (
                    <span key={idx} className="px-2 py-1 bg-slate-100 text-slate-600 text-[9px] font-bold rounded-md border border-slate-200">
                      {sitio}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2 text-slate-600">
                  <span className="material-symbols-outlined text-lg">location_on</span>
                  <span className="text-xs font-semibold text-slate-600">{event.location}</span>
                </div>
                <div className="size-8 rounded-full border border-slate-200 flex items-center justify-center group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all">
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}