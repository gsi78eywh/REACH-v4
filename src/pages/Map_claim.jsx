import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Link } from 'react-router-dom';

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;


export default function MapClaim() {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!mapContainer.current) return;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [123.8854, 10.3157],
      zoom: 15,
      maxBounds: [[123.80, 10.20], [124.00, 10.45]],
    });

    map.current.addControl(new mapboxgl.NavigationControl(), 'bottom-right');

    map.current.on('load', () => {
      const households = [
        { id: 'FAM-001', name: 'Abellana, Roberto P.', lng: 123.8870, lat: 10.3180, status: 'claimed' },
        { id: 'FAM-002', name: 'Garces, Elena S.', lng: 123.8845, lat: 10.3155, status: 'waiting' },
      ];

      households.forEach((hh) => {
        // Create a larger, more visible marker
        const el = document.createElement('div');
        el.className = 'marker';
        el.style.width = '14px';
        el.style.height = '14px';
        el.style.borderRadius = '50%';
        el.style.backgroundColor = hh.status === 'claimed' ? '#22c55e' : '#ef4444';
        el.style.border = '2px solid white';
        el.style.boxShadow = '0 2px 4px rgba(0,0,0,0.3)';
        el.style.cursor = 'pointer';

        new mapboxgl.Marker(el)
          .setLngLat([hh.lng, hh.lat])
          .addTo(map.current);

        el.addEventListener('click', () => {
          setSelected(hh);
          map.current.flyTo({ center: [hh.lng, hh.lat], zoom: 17 });
        });
      });
    });

    map.current.on('error', (e) => {
      console.error('Mapbox error:', e);
    });

    return () => {
      if (map.current) map.current.remove();
    };
  }, []);

  return (
    <div className="fixed top-0 left-64 right-0 bottom-0 -mt-16 -ml-8 -mr-8 -mb-8 z-0">
      <div ref={mapContainer} className="absolute inset-0" />

      {/* Legend Box – matches your static HTML design */}
      <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-md p-2.5 rounded-xl border border-slate-200 shadow-xl pointer-events-none">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="size-2 bg-green-500 rounded-full"></span>
            <span className="text-[9px] font-black text-slate-700 uppercase">Claimed</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="size-2 bg-red-500 rounded-full"></span>
            <span className="text-[9px] font-black text-slate-700 uppercase">Waiting</span>
          </div>
        </div>
      </div>

      {selected && (
        <div className="absolute bottom-6 left-6 right-6 md:left-auto md:right-auto md:w-72 z-20 bg-white rounded-2xl shadow-2xl border border-slate-200 p-4">
          <div className="flex justify-between">
            <div>
              <h4 className="font-black text-[13px]">{selected.name}</h4>
              <p className="text-[9px] text-slate-400 font-bold">{selected.id}</p>
            </div>
            <button onClick={() => setSelected(null)} className="p-1 hover:bg-slate-100 rounded-md">
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          </div>
          <div className="pt-3 border-t mt-2 flex justify-between">
            <div className="flex gap-1.5 items-center">
              <span className={`size-1.5 rounded-full ${selected.status === 'claimed' ? 'bg-green-500' : 'bg-red-500'}`} />
              <span className="text-[9px] font-black uppercase">{selected.status}</span>
            </div>
            <Link
              to={selected.status === 'claimed' ? '/proof/1' : '/proof/take'}
              className="px-3 py-1.5 bg-primary text-white text-[10px] font-black rounded-lg uppercase"
            >
              Process
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}