import { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

export default function Map() {
  const mapContainer = useRef(null);
  const map = useRef(null);

  useEffect(() => {
    if (!mapContainer.current) return;

    map.current = new mapboxgl.Map({
  container: mapContainer.current,
  style: 'mapbox://styles/mapbox/streets-v12',  // changed from dark-v11
  center: [123.8854, 10.3157],
  zoom: 15,
  maxBounds: [[123.80, 10.20], [124.00, 10.45]]
});

    map.current.addControl(new mapboxgl.NavigationControl(), 'bottom-right');

    const households = [
      { id: 'FAM-001', name: 'Abellana, Roberto P.', lng: 123.8870, lat: 10.3180 },
      { id: 'FAM-002', name: 'Garces, Elena S.', lng: 123.8845, lat: 10.3155 },
      { id: 'FAM-003', name: 'Mendoza, Danilo T.', lng: 123.8890, lat: 10.3210 },
      { id: 'FAM-004', name: 'Sotto, Maria L.', lng: 123.8860, lat: 10.3160 }
    ];

    map.current.on('load', () => {
      households.forEach(hh => {
        const el = document.createElement('div');
        el.className = 'marker';
        el.style.width = '12px';
        el.style.height = '12px';
        el.style.borderRadius = '50%';
        el.style.backgroundColor = '#0d59f2';
        el.style.border = '2px solid white';
        el.style.boxShadow = '0 2px 4px rgba(0,0,0,0.2)';
        el.style.cursor = 'pointer';

        const marker = new mapboxgl.Marker(el)
          .setLngLat([hh.lng, hh.lat])
          .addTo(map.current);

        el.addEventListener('click', () => {
          alert(`${hh.name} (${hh.id})`); // or show info card
        });
      });
    });

    return () => map.current.remove();
  }, []);

  // Key: ensure the container has a height. Here we use viewport minus header.
  return (
  <div className="relative w-full h-full -m-8" style={{ height: 'calc(100vh - 64px)' }}>
    <div ref={mapContainer} className="absolute inset-0 rounded-lg overflow-hidden" />
  </div>
);
}