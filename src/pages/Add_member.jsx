import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function AddMember() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: '',
    middleName: '',
    lastName: '',
    birthdate: '',
    sex: 'Male',
    familyRole: 'Son',
    education: '',
    occupation: '',
    contact: '',
    isVoter: false,
    isVaccinated: false,
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleCheck = (e) => setForm({ ...form, [e.target.name]: e.target.checked });
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Member added', form);
    navigate('/residents/member');
  };

  return (
    <div className="flex-1 flex flex-col h-screen overflow-y-auto">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 px-8 py-5">
        <div>
          <h2 className="text-2xl font-bold leading-tight">Add Family Member</h2>
          <nav className="flex gap-2 text-xs font-medium text-slate-400 mt-1">
            <span>Home</span>
            <span className="material-symbols-outlined text-sm">chevron_right</span>
            <span>Residents</span>
            <span className="material-symbols-outlined text-sm">chevron_right</span>
            <span className="text-primary/80 font-semibold">Registration</span>
          </nav>
        </div>
      </header>

      <div className="p-8 max-w-4xl mx-auto w-full">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Details */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b bg-slate-50/50">
              <h3 className="text-xs font-bold uppercase tracking-widest">Personal Details</h3>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase mb-1.5">First Name</label>
                <input
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase mb-1.5">Middle Name</label>
                <input
                  name="middleName"
                  value={form.middleName}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:border-primary outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase mb-1.5">Surname</label>
                <input
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:border-primary outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase mb-1.5">Birthdate</label>
                <input
                  name="birthdate"
                  type="date"
                  value={form.birthdate}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase mb-1.5">Sex</label>
                <select
                  name="sex"
                  value={form.sex}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none"
                >
                  <option>Male</option>
                  <option>Female</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase mb-1.5">Family Role</label>
                <select
                  name="familyRole"
                  value={form.familyRole}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none"
                >
                  <option>Father</option>
                  <option>Mother</option>
                  <option>Son</option>
                  <option>Daughter</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b bg-slate-50/50">
              <h3 className="text-xs font-bold uppercase tracking-widest">Additional Information</h3>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase mb-1.5">Educational Attainment</label>
                <input
                  name="education"
                  value={form.education}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase mb-1.5">Occupation</label>
                <input
                  name="occupation"
                  value={form.occupation}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase mb-1.5">Contact Number</label>
                <input
                  name="contact"
                  value={form.contact}
                  onChange={handleChange}
                  placeholder="09XX XXX XXXX"
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none"
                />
              </div>
              <div className="flex items-center gap-6 pt-5">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="isVoter"
                    checked={form.isVoter}
                    onChange={handleCheck}
                    className="w-4 h-4 rounded text-primary"
                  />
                  <span className="text-sm font-semibold">Registered Voter</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="isVaccinated"
                    checked={form.isVaccinated}
                    onChange={handleCheck}
                    className="w-4 h-4 rounded text-primary"
                  />
                  <span className="text-sm font-semibold">Vaccinated</span>
                </label>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pb-12">
            <button type="button" onClick={() => navigate(-1)} className="px-6 py-2 text-sm font-bold text-slate-500 hover:text-slate-800">
              Cancel
            </button>
            <button type="submit" className="px-8 py-2.5 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark shadow-lg shadow-primary/20 flex gap-2">
              <span className="material-symbols-outlined text-lg">save</span>
              Save Member
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}