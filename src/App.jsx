import { Routes, Route } from 'react-router-dom'
import DashboardLayout from './layouts/DashboardLayout'
import Dashboard from './pages/Dashboard'
import DashboardMobile from './pages/Dashboard_Mobile'
import Sitio from './pages/Sitio'
import AddSitio from './pages/Add_sitio'
import Household from './pages/Household'
import AddHousehold from './pages/Add_household'
import Family from './pages/Family'
import AddFamily from './pages/Add_family'
import Member from './pages/Member'
import AddMember from './pages/Add_member'
import Accounts from './pages/Accounts'
import AddAccounts from './pages/Add_Accounts'
import Events from './pages/Events'
import AddEvents from './pages/Add_Events'
import ViewEvent from './pages/View_event'
import ViewEventFamily from './pages/View_event_family'
import Map from './pages/Map'
import MapClaim from './pages/Map_claim'
import FollowUp from './pages/Follow_up'
import MultiFamilyHousehold from './pages/Multi_family_household'
import ProofView from './pages/Proof_view'
import TakePhotoProof from './pages/Take_photo_proof'
import EditEligibility from './pages/Edit_Eligibility'
import Test from './pages/Test'

function App() {
  return (
    
    <Routes>
      <Route path="/" element={<DashboardLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="mobile-dashboard" element={<DashboardMobile />} />
        <Route path="sitio" element={<Sitio />} />
        <Route path="sitio/add" element={<AddSitio />} />
        <Route path="residents/household" element={<Household />} />
        <Route path="household/add" element={<AddHousehold />} />
        <Route path="residents/family" element={<Family />} />
        <Route path="family/add" element={<AddFamily />} />
        <Route path="residents/member" element={<Member />} />
        <Route path="member/add" element={<AddMember />} />
        <Route path="accounts" element={<Accounts />} />
        <Route path="accounts/add" element={<AddAccounts />} />
        <Route path="events" element={<Events />} />
        <Route path="events/add" element={<AddEvents />} />
        <Route path="events/:id" element={<ViewEvent />} />
        <Route path="events/:id/families" element={<ViewEventFamily />} />
        <Route path="map" element={<Map />} />
        <Route path="map/claim" element={<MapClaim />} />
        <Route path="follow-up" element={<FollowUp />} />
        <Route path="multi-family" element={<MultiFamilyHousehold />} />
        <Route path="proof/:id" element={<ProofView />} />
        <Route path="proof/take" element={<TakePhotoProof />} />
        <Route path="eligibility/:id/edit" element={<EditEligibility />} />
        <Route path="test" element={<Test />} />
      </Route>
    </Routes>

  )
}

export default App