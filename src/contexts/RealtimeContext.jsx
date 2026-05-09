import { createContext, useContext, useState } from 'react'

const RealtimeContext = createContext()

export function useRealtime() {
  return useContext(RealtimeContext)
}

export function RealtimeProvider({ children }) {
  const [dashboardStats] = useState({
    reliefPacks: 1350,
    totalHouseholds: 1280,
    multiFamily: 142,
    totalFamilies: 1450,
    totalPopulation: 5420,
    male: 2600,
    female: 2820,
    infants: 210,
    seniors: 650,
    ageGroups: [
      { label: '60+ (Seniors)', value: 245, color: 'orange' },
      { label: '18 - 59 (Adults)', value: 842, color: 'primary' },
      { label: '13 - 17 (Youth)', value: 312, color: 'blue' },
      { label: '0 - 12 (Children)', value: 456, color: 'green' },
    ],
    householdSizes: [
      { range: '5+ Members', percent: 45, color: 'primary' },
      { range: '3-4 Members', percent: 30, color: 'blue-400' },
      { range: '1-2 Members', percent: 15, color: 'blue-200' },
      { range: 'Other', percent: 10, color: 'slate-200' },
    ],
    recentResidents: [
      { name: 'Juan Dela Cruz', address: 'Purok 1, Mangga St.', age: 45, gender: 'Male', voterStatus: 'Active', avatar: 'https://ui-avatars.com/api/?name=Juan+Dela+Cruz' },
      { name: 'Maria Santos', address: 'Purok 3, Santol St.', age: 32, gender: 'Female', voterStatus: 'Active', avatar: 'https://ui-avatars.com/api/?name=Maria+Santos' },
    ]
  })
  return <RealtimeContext.Provider value={{ dashboardStats }}>{children}</RealtimeContext.Provider>
}