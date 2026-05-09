import GenderCard from "@/dashboard/GenderCard";
import AgeDistribution from "@/dashboard/AgeDistribution";
import HouseholdSizeChart from "@/dashboard/HouseholdSizeChart";
import RecentResidentsTable from "@/dashboard/RecentResidentsTable";
import { useRealtime } from '../contexts/RealtimeContext';
import StatCard from "@/dashboard/StatCard";

export default function Dashboard() {
  const { dashboardStats } = useRealtime()
  const { reliefPacks, totalHouseholds, multiFamily, totalFamilies, totalPopulation, male, female, infants, seniors, ageGroups, householdSizes, recentResidents } = dashboardStats
  return (
    <div className="space-y-8 max-w-[1600px] mx-auto w-full">
      <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2"><span className="material-symbols-outlined text-primary">bar_chart</span>Demographics & Statistics</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6">
        <StatCard title="Relief Readiness" value={reliefPacks} subtext="Total Ayuda Packs Needed" goal="100% Prepared" progress={100} bgColor="bg-green-600" icon="inventory_2" />
        <StatCard title="Total Households" value={totalHouseholds} subtext="Registered dwellings" bgColor="bg-slate-900" icon="home_work" />
        <StatCard title="Multi-Family" value={multiFamily} subtext="Shared dwellings • View List" bgColor="bg-amber-500" icon="diversity_3" link="/multi-family" />
        <StatCard title="Total Families" value={totalFamilies} subtext="Distinct family units" bgColor="bg-teal-600" icon="family_restroom" />
        <StatCard title="Total Population" value={totalPopulation} subtext="Total residents" bgColor="bg-blue-600" icon="groups" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <GenderCard title="Total Male" value={male} percent={48} color="sky" />
        <GenderCard title="Total Female" value={female} percent={52} color="pink" />
        <GenderCard title="Babies / Infants" value={infants} subtext="0-2 years old" trend="+5 New" color="purple" icon="child_care" />
        <GenderCard title="Senior Citizens" value={seniors} subtext="60+ years old" percent="12%" color="amber" icon="elderly" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AgeDistribution groups={ageGroups} />
        <HouseholdSizeChart sizes={householdSizes} avgMembers={5.2} />
      </div>
      <RecentResidentsTable residents={recentResidents} />
    </div>
  )
}