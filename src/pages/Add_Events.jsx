import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AddEvents() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    sitios: [],
    startDateTime: '',
    location: '',
    description: '',
  });

  const sitiosList = [
    'Sitio Mangga',
    'Sitio Rambutan',
    'Sitio Lawis',
    'Sitio Kamansi',
    'Sitio Riverside',
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox' && name === 'sitios') {
      if (checked) {
        setFormData((prev) => ({
          ...prev,
          sitios: [...prev.sitios, value],
        }));
      } else {
        setFormData((prev) => ({
          ...prev,
          sitios: prev.sitios.filter((s) => s !== value),
        }));
      }
    } else if (name === 'selectAll') {
      if (checked) {
        setFormData((prev) => ({ ...prev, sitios: [...sitiosList] }));
      } else {
        setFormData((prev) => ({ ...prev, sitios: [] }));
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Event created:', formData);
    navigate('/events');
  };

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto w-full">
      <form onSubmit={handleSubmit} className="space-y-6 pb-20">
        {/* General Information */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">General Information</h3>
          </div>
          <div className="p-6">
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Flood Drill 2026 or Relief Goods Distribution"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all"
              required
            />
          </div>
        </div>

        {/* Target Areas */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Target Areas (Sitios)</h3>
          </div>
          <div className="p-6">
            <p className="text-xs text-slate-500 mb-4">Select which Sitios should receive this alert and be included in the event.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {sitiosList.map((sitio) => (
                <label
                  key={sitio}
                  className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 bg-slate-50/50 cursor-pointer hover:border-primary/30 transition-all group"
                >
                  <input
                    type="checkbox"
                    name="sitios"
                    value={sitio}
                    checked={formData.sitios.includes(sitio)}
                    onChange={handleChange}
                    className="size-4 rounded border-slate-300 text-primary focus:ring-primary/20"
                  />
                  <span className="text-sm font-semibold text-slate-700 group-hover:text-primary transition-colors">{sitio}</span>
                </label>
              ))}
              <label className="flex items-center gap-3 p-3 rounded-xl border border-primary/20 bg-primary/5 cursor-pointer transition-all group">
                <input
                  type="checkbox"
                  name="selectAll"
                  checked={formData.sitios.length === sitiosList.length}
                  onChange={handleChange}
                  className="size-4 rounded border-slate-300 text-primary focus:ring-primary/20"
                />
                <span className="text-sm font-bold text-primary">All Sitios</span>
              </label>
            </div>
          </div>
        </div>

        {/* Schedule & Location */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Schedule & Location</h3>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Start Date & Time</label>
              <input
                type="datetime-local"
                name="startDateTime"
                value={formData.startDateTime}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Location / Venue</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Barangay Hall Grounds"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none text-sm"
                required
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Detailed Description</label>
              <textarea
                name="description"
                rows="4"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the event objectives, requirements for residents, etc."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-primary outline-none text-sm"
                required
              ></textarea>
            </div>
          </div>
        </div>

        {/* REACH Communication Hub */}
        <div className="bg-blue-50 rounded-2xl border border-blue-100 p-6">
          <div className="flex items-start gap-4">
            <div className="size-10 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined">sms</span>
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-blue-900">REACH Communication Hub</h4>
              <p className="text-sm text-blue-700 mt-1">
                Automated SMS will be sent to residents in the <b>selected Sitios</b> above upon publishing.
              </p>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-10 py-3.5 bg-primary text-white rounded-2xl font-black hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 flex items-center gap-2"
          >
            <span className="material-symbols-outlined">publish</span>
            Publish & Notify Residents
          </button>
        </div>
      </form>
    </div>
  );
}