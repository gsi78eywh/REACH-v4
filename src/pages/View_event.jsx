import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function ViewEvent() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock event data – replace with API call later
  useEffect(() => {
    // Simulate fetching event by id
    const mockEvents = {
      1: {
        id: 1,
        title: "Post-Typhoon Distribution",
        date: "Nov 02, 2026",
        time: "01:00 PM",
        location: "Barangay Covered Court",
        description: "Distribution of emergency food packs and hygiene kits for households affected by recent flooding.",
        sitios: [
          { name: "Sitio Mangga", families: 112, smsPercent: 100, claimPercent: 85, claimedPacks: 95, totalPacks: 112 },
          { name: "Sitio Riverside", families: 85, smsPercent: 45, claimPercent: 12, claimedPacks: 10, totalPacks: 85 },
        ],
        totalFamilies: 197,
        totalClaimedPacks: 105,
        totalPacks: 197,
        status: "Upcoming",
      },
      2: {
        id: 2,
        title: "Fire Drill & Evacuation",
        date: "Nov 15, 2026",
        time: "09:00 AM",
        location: "Barangay Plaza",
        description: "Community fire drill and earthquake evacuation simulation. All residents urged to participate.",
        sitios: [
          { name: "Sitio Mangga", families: 112, smsPercent: 100, claimPercent: 85, claimedPacks: 95, totalPacks: 112 },
          { name: "Sitio Lawis", families: 56, smsPercent: 100, claimPercent: 70, claimedPacks: 39, totalPacks: 56 },
        ],
        totalFamilies: 168,
        totalClaimedPacks: 134,
        totalPacks: 168,
        status: "Upcoming",
      },
    };
    setEvent(mockEvents[id] || null);
    setLoading(false);
  }, [id]);

  if (loading) {
    return <div className="p-8 text-center text-slate-500">Loading event details...</div>;
  }

  if (!event) {
    return <div className="p-8 text-center text-red-500">Event not found.</div>;
  }

  // Calculate overall SMS and claim percentages
  const overallSmsPercent = Math.round(
    event.sitios.reduce((acc, s) => acc + s.smsPercent, 0) / event.sitios.length
  );
  const overallClaimPercent = Math.round((event.totalClaimedPacks / event.totalPacks) * 100);

  return (
    <div className="flex-1 flex flex-col h-screen overflow-y-auto">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 px-8 py-4 flex justify-between flex-wrap gap-4">
        <div className="flex gap-4">
          <Link to="/events" className="size-10 flex items-center justify-center hover:bg-slate-100 rounded-xl transition-colors">
            <span className="material-symbols-outlined text-slate-600">arrow_back</span>
          </Link>
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h2 className="text-xl font-black text-slate-900 tracking-tight">{event.title}</h2>
              <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-[10px] font-black uppercase rounded-md border border-amber-200">
                {event.status}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">
              ID: DR-2026-00{event.id} • Scheduled: {event.date}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/follow-up"
            className="flex items-center gap-2 px-4 py-2.5 bg-slate-50 text-slate-600 rounded-xl hover:bg-slate-100 transition-all group"
          >
            <span className="material-symbols-outlined text-xl">history</span>
            <span className="text-[10px] font-black uppercase tracking-widest">Follow Up</span>
          </Link>
          <Link
            to="/map/claim"
            className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl hover:bg-primary-dark transition-all shadow-md shadow-primary/20 group"
          >
            <span className="material-symbols-outlined text-xl group-hover:scale-110 transition-transform">map</span>
            <span className="text-[10px] font-black uppercase tracking-widest">Coverage Map</span>
          </Link>
        </div>
      </header>

      <div className="p-8 max-w-6xl mx-auto w-full">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl border-2 border-primary/20 shadow-md relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <span className="material-symbols-outlined text-6xl text-primary">quick_phrases</span>
            </div>
            <div className="relative z-10">
              <p className="text-[10px] font-bold text-primary uppercase tracking-widest">REACH SMS Transmission</p>
              <div className="flex items-end gap-3 mt-2">
                <h4 className="text-4xl font-black text-slate-900">{event.totalFamilies}</h4>
                <p className="text-sm font-bold text-slate-400 pb-1">/ {event.totalFamilies} Families Informed</p>
              </div>
              <div className="mt-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-600 flex items-center gap-1">
                    <span className="size-2 bg-primary rounded-full animate-ping"></span>
                    Broadcasting to Sitios...
                  </span>
                  <span className="text-xs font-black text-primary">{overallSmsPercent}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                  <div className="bg-primary h-full rounded-full" style={{ width: `${overallSmsPercent}%` }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl shadow-xl shadow-slate-200">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Overall Distribution Progress</p>
            <div className="flex items-end gap-3 mt-2">
              <h4 className="text-4xl font-black text-white">{overallClaimPercent}%</h4>
              <p className="text-sm font-bold text-slate-500 pb-1">Total Goal Reached</p>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                <p className="text-[10px] text-slate-400 font-bold uppercase">Claimed</p>
                <p className="text-lg font-bold text-white leading-tight">
                  {event.totalClaimedPacks} <span className="text-[10px] text-slate-500">Packs</span>
                </p>
              </div>
              <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                <p className="text-[10px] text-slate-400 font-bold uppercase">Remaining</p>
                <p className="text-lg font-bold text-white leading-tight">
                  {event.totalPacks - event.totalClaimedPacks} <span className="text-[10px] text-slate-500">Packs</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sitio Breakdown Table */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Sitio Breakdown</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50">
                  <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-wider">Sitio Name</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-wider text-center">SMS Informed</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-wider text-center">Claim %</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {event.sitios.map((sitio, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-900 group-hover:text-primary transition-colors">{sitio.name}</div>
                      <div className="text-[10px] text-slate-400 italic font-medium">{sitio.families} Families Total</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col items-center gap-1">
                        <span className={`text-xs font-black ${sitio.smsPercent === 100 ? 'text-green-600' : 'text-primary animate-pulse'}`}>
                          {sitio.smsPercent}%
                        </span>
                        <div className="w-24 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                          <div className={`h-full rounded-full ${sitio.smsPercent === 100 ? 'bg-green-500' : 'bg-primary'}`} style={{ width: `${sitio.smsPercent}%` }}></div>
                        </div>
                        <span className="text-[9px] text-slate-400 uppercase font-bold">
                          {sitio.smsPercent === 100 ? 'Broadcasting Done' : 'Sending SMS...'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col items-center gap-1">
                        <span className="text-xs font-black text-slate-900">{sitio.claimPercent}%</span>
                        <div className="w-24 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                          <div className="bg-primary h-full rounded-full" style={{ width: `${sitio.claimPercent}%` }}></div>
                        </div>
                        <span className="text-[9px] text-slate-400 uppercase font-bold">
                          {sitio.claimedPacks} of {sitio.totalPacks} Packs
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/events/${event.id}/families?sitio=${encodeURIComponent(sitio.name)}`}
                          className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-all"
                          title="View Family Checklist"
                        >
                          <span className="material-symbols-outlined text-xl">groups</span>
                        </Link>
                        <button
                          className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-all"
                          title="Sitio Map View"
                          onClick={() => alert(`Map view for ${sitio.name}`)}
                        >
                          <span className="material-symbols-outlined text-xl">location_on</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}