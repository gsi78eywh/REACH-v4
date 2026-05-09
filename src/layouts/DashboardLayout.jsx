import { Outlet } from 'react-router-dom';
import Sidebar from '../Components/common/Sidebar';
import Header from '../Components/common/Header';

export default function DashboardLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-background-light">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-y-auto ml-64">
        <Header />
        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}