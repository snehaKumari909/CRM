import React from "react";

import {
  Menu,
  PlusCircle,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const Header = ({
  setSidebarOpen,
  title = "Dashboard",
  subtitle = "Overview of your production sheets",
}) => {

  const navigate = useNavigate();

  return (

    <div className="bg-white shadow-sm border-b px-4 md:px-8 py-2.5 flex items-center justify-between">

      {/* Left */}
      <div className="flex items-center gap-4">

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden"
          onClick={() => setSidebarOpen(true)}
        >
          <Menu size={28} />
        </button>

        {/* Title */}
        <div>

          <h1 className="text-2xl md:text-4xl font-serif font-bold text-[#3d2a1f]">

            {title}

          </h1>

          <p className="text-gray-500 text-sm md:text-base">

            {subtitle}

          </p>

        </div>
      </div>

      {/* Right */}
      <button
        onClick={() => navigate("/new-order")}
        className="bg-[#4b3124] text-white px-4 md:px-6 py-2 md:py-3 rounded-md flex items-center gap-2 hover:opacity-90 transition"
      >

        <PlusCircle size={18} />

        <span className="hidden sm:block">
          New Order
        </span>

      </button>
    </div>
  );
};

export default Header;