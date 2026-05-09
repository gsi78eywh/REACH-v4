import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

export default function AddHousehold() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ head_name: '', address: '', latitude: '', longitude: '' })
  const [map, setMap] = useState(null)
  const [marker, setMarker] = useState(null)

  useEffect(() => {
    const mapInstance = L.map('map').setView([10.3157, 123.8854], 15)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap' }).addTo(mapInstance)
    setMap(mapInstance)
    mapInstance.on('click', (e) => updateLocation(e.latlng.lat, e.latlng.lng, mapInstance))
    return () => mapInstance.remove()
  }, [])

  const updateLocation = (lat, lng, mapInstance) => {
    setForm(prev => ({ ...prev, latitude: lat.toFixed(6), longitude: lng.toFixed(6) }))
    if (marker) marker.setLatLng([lat, lng])
    else {
      const newMarker = L.marker([lat, lng], { draggable: true }).addTo(mapInstance)
      newMarker.on('dragend', (e) => updateLocation(e.target.getLatLng().lat, e.target.getLatLng().lng, mapInstance))
      setMarker(newMarker)
    }
    mapInstance.panTo([lat, lng])
  }

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        updateLocation(pos.coords.latitude, pos.coords.longitude, map)
        map.setZoom(18)
      }, (err) => alert(err.message))
    } else alert('Geolocation not supported')
  }

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Household added', form)
    navigate('/residents/household')
  }

  return (
    <div className="flex-1 overflow-y-auto h-screen relative">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 px-8 py-5 flex justify-between">
        <div><div className="flex gap-2 text-xs font-medium text-slate-400 mb-1"><a href="/residents/household" className="hover:text-primary">Households</a><span className="material-symbols-outlined text-sm">chevron_right</span><span className="text-slate-600">New Registration</span></div><h2 className="text-2xl font-bold tracking-tight">Register Household</h2></div>
        <button onClick={() => navigate(-1)} className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-lg text-sm font-semibold">Cancel</button>
      </header>
      <div className="p-8 max-w-4xl mx-auto">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-lg font-bold flex gap-2 border-b pb-4"><span className="material-symbols-outlined text-primary">home</span>Household Information</h3>
            <div><label className="block text-sm font-bold mb-1.5">Household Head Name</label><input name="head_name" value={form.head_name} onChange={handleChange} required placeholder="Enter full name (Last Name, First Name)" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none" /></div>
            <div><label className="block text-sm font-bold mb-1.5">Street Address / Landmark</label><input name="address" value={form.address} onChange={handleChange} required placeholder="House No., Street Name, or nearby Landmark" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none" /></div>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <div className="flex justify-between border-b pb-4"><div className="flex gap-2"><span className="material-symbols-outlined text-primary">location_on</span><h3 className="text-lg font-bold">Pinpoint Location</h3></div><button type="button" onClick={getLocation} className="flex gap-2 px-4 py-2 bg-primary/10 text-primary hover:bg-primary/20 rounded-xl text-xs font-black uppercase"><span className="material-symbols-outlined text-sm">my_location</span>Detect My Location</button></div>
            <p className="text-sm text-slate-500 italic">Click the map to place a pin at the exact location of the dwelling.</p>
            <div id="map" className="w-full h-[400px] rounded-2xl border-2 border-slate-100 shadow-inner z-0"></div>
            <div className="grid grid-cols-2 gap-4"><div className="p-4 bg-slate-50 rounded-2xl"><label className="text-[10px] font-black uppercase tracking-widest mb-1">Latitude</label><input type="text" name="latitude" value={form.latitude} readOnly className="bg-transparent text-sm font-black outline-none w-full" /></div><div className="p-4 bg-slate-50 rounded-2xl"><label className="text-[10px] font-black uppercase tracking-widest mb-1">Longitude</label><input type="text" name="longitude" value={form.longitude} readOnly className="bg-transparent text-sm font-black outline-none w-full" /></div></div>
          </div>
          <div className="flex justify-end gap-3 pb-12"><button type="reset" className="px-6 py-2.5 text-sm font-bold text-slate-400 hover:text-slate-600">Clear Fields</button><button type="submit" className="flex gap-2 px-8 py-3 bg-primary hover:bg-primary-dark text-white rounded-xl text-sm font-bold shadow-lg shadow-primary/20"><span className="material-symbols-outlined text-xl">save</span>Register Household</button></div>
        </form>
      </div>
    </div>
  )
}