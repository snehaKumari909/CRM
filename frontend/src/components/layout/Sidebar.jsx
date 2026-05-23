import React from "react";
import { Link } from "react-router-dom";

import {
  LayoutDashboard,
  FileText,
  PlusCircle,
  Package,
  Factory,
  Palette,
  Layers,
  Settings,
  X,
} from "lucide-react";

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {

const menuItems = [

  {
    icon: <LayoutDashboard size={20} />,
    title: "Dashboard",
    path: "/",
    active: true,
  },

  {
    icon: <FileText size={20} />,
    title: "Orders",
    path: "/orders",
  },

  {
    icon: <PlusCircle size={20} />,
    title: "New Order",
    path: "/new-order",
  },

  {
    icon: <Package size={20} />,
    title: "Products",
    path: "/products",
  },

  {
    icon: <FileText size={20} />,
    title: "Quotation",
    path: "/quotation",
    badge: "NEW",
  },

  {
    icon: <Factory size={20} />,
    title: "Factory / Unit",
    path: "/factory",
  },

  {
    icon: <Palette size={20} />,
    title: "Leather Library",
    path: "/leather-library",
  },

  {
    icon: <Layers size={20} />,
    title: "Finish Library",
    path: "/finish-library",
  },

  {
    icon: <Settings size={20} />,
    title: "Template Settings",
    path: "/settings",
  },
];

  return (
    <>
      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed lg:static top-0 left-0 z-50 h-screen w-[270px] bg-white border-r transition-transform duration-300 flex flex-col justify-between

        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}

        lg:translate-x-0`}
      >

        {/* Top */}
        <div>

          {/* Mobile Close */}
          <div className="flex justify-end p-4 lg:hidden">
            <button onClick={() => setSidebarOpen(false)}>
              <X size={26} />
            </button>
          </div>

          {/* Logo */}
          <div className="px-6 pb-6 border-b">
            <h1 className="text-4xl font-serif font-bold text-[#4b3124]">
              JAIPUR
            </h1>

            <p className="text-sm italic text-gray-500">
              A fine wood furniture company
            </p>
          </div>

          {/* Hindi Button */}
          <div className="p-5">
            <button className="w-full border rounded-md py-2 text-gray-600 hover:bg-gray-100">
              🌐 हिंदी में देखें
            </button>
          </div>

          {/* Menu */}
          <div className="px-4 space-y-2">

            {menuItems.map((item, index) => (
  <SidebarItem
    key={index}
    icon={item.icon}
    title={item.title}
    active={item.active}
    badge={item.badge}
    path={item.path}
  />
))}
          </div>
        </div>

        {/* Bottom */}
        <div className="p-5 border-t">

          <div className="flex items-center gap-3 mb-4">

            <div className="w-9 h-9 rounded-full bg-purple-200 flex items-center justify-center">
              👤
            </div>

            <span className="text-gray-700 font-medium">
              admin
            </span>
          </div>

          <button className="w-full border rounded-md py-2 hover:bg-gray-100">
            🔑 Change Password
          </button>
        </div>
      </div>
    </>
  );
};


// Sidebar Item
const SidebarItem = ({
  icon,
  title,
  active,
  badge,
  path,
}) => {

  return (

    <Link to={path}>

      <div
        className={`flex items-center justify-between px-4 py-3 rounded-lg cursor-pointer transition

        ${
          active
            ? "bg-[#4b3124] text-white"
            : "text-gray-600 hover:bg-gray-100"
        }`}
      >

        <div className="flex items-center gap-3">

          {icon}

          <span className="text-[16px]">
            {title}
          </span>

        </div>

        {badge && (
          <span className="bg-yellow-400 text-white text-xs px-2 py-1 rounded-full">
            {badge}
          </span>
        )}

      </div>

    </Link>
  );
};

export default Sidebar;