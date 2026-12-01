import { useState } from "react";
import { Outlet } from "react-router-dom";
import { useOverview } from "../../hooks/dashboard/useOverview";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { data } = useOverview();

  return (
    <div
      dir="rtl"
      className="h-screen overflow-hidden flex bg-bg-neutral text-text-primary"
    >
      {/* السايد بار ثابت 100% */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* العمود الأيسر: هيدر ثابت + محتوى قابل للتمرير فقط */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <Header
          onOpenSidebar={() => setSidebarOpen(true)}
          user={data?.user}
        />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-[1400px] w-full mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}