
import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../components/layout/Siderbar";
import Navbar from "../components/layout/Navbar";

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="min-h-screen lg:ml-64">
        <Navbar
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="mx-auto max-w-[1600px] p-4 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
