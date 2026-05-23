import React, { useState } from "react";

import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";

const Dashboard = () => {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex bg-[#f7f5f3] min-h-screen">

      {/* Sidebar */}
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* Main */}
      <div className="flex-1">

        {/* Header */}
        <Header setSidebarOpen={setSidebarOpen} />

        {/* Content */}
        <div className="p-4 md:p-4">

          <div className="bg-white rounded-xl p-10 shadow-sm">
            <h2 className="text-2xl font-bold">
              CRM Dashboard Content
            </h2>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;