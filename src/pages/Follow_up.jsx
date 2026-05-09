import { useState } from 'react'

export default function FollowUp() {
  const [modalOpen, setModalOpen] = useState(false)
  const [currentHousehold, setCurrentHousehold] = useState(null)
  const [message, setMessage] = useState('')
  const households = [
    { head: 'Reyes, Juan P.', sitio: 'Sitio Mangga • Purok 4', packs: 2, secondary: '0918-XXX-5521' },
    { head: 'Dela Cruz, Maria S.', sitio: 'Centro • Purok 1', packs: 1, secondary: '0915-XXX-1123' }
  ]
  const openModal = (hh) => {
    setCurrentHousehold(hh)
    setMessage(`REACH [Brgy]: Follow-up for ${hh.head}. Your ${hh.packs} Ayuda Pack(s) are still unclaimed at the Hall. Please collect before 5PM today.`)
    setModalOpen(true)
  }
  const sendSms = () => { alert(`SMS sent to ${currentHousehold.secondary}: ${message}`); setModalOpen(false) }
  return (
    <div className="flex-1 overflow-y-auto h-screen">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 px-8 py-4 flex justify-between">
        <div className="flex gap-4">
          <button onClick={() => window.history.back()} className="size-10 flex items-center justify-center hover:bg-slate-100 rounded-xl">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div>
            <div className="flex gap-3">
              <h2 className="text-xl font-black">Post-Typhoon Distribution</h2>
              <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-[10px] font-black uppercase rounded-md">Secondary Contact Follow-Up</span>
            </div>
            <p className="text-[11px] font-bold uppercase tracking-wider mt-0.5">Status: <span className="text-slate-900">42 Claims Remaining</span> • ID: <span className="text-slate-900">DR-2026-001</span></p>
          </div>
        </div>
        <button onClick={() => alert('Broadcast to all secondary lines')} className="flex gap-2 px-5 py-2.5 bg-amber-500 text-white rounded-xl">
          <span className="material-symbols-outlined text-xl">broadcast_on_personal</span>
          <span className="text-[10px] font-black uppercase">Broadcast to All Sec. Lines</span>
        </button>
      </header>

      <div className="p-8 max-w-6xl mx-auto">
        <div className="mb-8 p-4 bg-blue-50 border border-blue-100 rounded-2xl flex gap-4">
          <div className="size-10 bg-blue-600 text-white rounded-xl flex items-center justify-center">
            <span className="material-symbols-outlined">info</span>
          </div>
          <div>
            <h4 className="text-sm font-black text-blue-900 uppercase">Secondary Line Protocol Active</h4>
            <p className="text-xs text-blue-700">Follow-up messages will be routed to the <b>secondary phone number</b> registered for each household.</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b">
                <th className="px-6 py-4 text-[10px] font-black uppercase">Household Head</th>
                <th className="px-6 py-4 text-center text-[10px] font-black uppercase">Eligibility</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase">Phone Details</th>
                <th className="px-6 py-4 text-right text-[10px] font-black uppercase">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {households.map((hh, idx) => (
                <tr key={idx} className="hover:bg-slate-50">
                  <td className="px-6 py-4">
                    <p className="text-sm font-black">{hh.head}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">{hh.sitio}</p>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="inline-flex px-3 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-lg">
                      <span className="text-xs font-black">{hh.packs} Packs</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-mono font-black text-primary">{hh.secondary}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => openModal(hh)} className="inline-flex gap-2 px-4 py-2.5 bg-amber-500 text-white rounded-xl text-[10px] font-black uppercase">
                      <span className="material-symbols-outlined text-sm">sms</span>
                      Follow Up
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && currentHousehold && (
        <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full mx-4">
            <div className="p-6 border-b flex justify-between">
              <div>
                <h3 className="text-lg font-black">Custom SMS Follow-Up</h3>
                <p className="text-xs text-slate-500">To: <span className="text-primary font-bold">{currentHousehold.head}</span></p>
              </div>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl">
                <p className="text-[10px] font-black text-amber-700 uppercase">Target Phone (Secondary)</p>
                <p className="text-sm font-mono font-bold">{currentHousehold.secondary}</p>
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">Message Content</label>
                <textarea rows="4" value={message} onChange={(e) => setMessage(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm"></textarea>
                <div className="flex justify-between mt-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Standard SMS (160 chars)</span>
                  <span className="text-[10px] font-bold text-slate-400">{message.length} / 160</span>
                </div>
              </div>
            </div>
            <div className="p-6 bg-slate-50 flex gap-3">
              <button onClick={() => setModalOpen(false)} className="flex-1 py-3 text-sm font-black text-slate-500 uppercase">Cancel</button>
              <button onClick={sendSms} className="flex-1 py-3 bg-primary text-white rounded-xl text-sm font-black uppercase flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-sm">send</span>
                Send Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}