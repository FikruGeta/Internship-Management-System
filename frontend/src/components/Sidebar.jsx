
import { NavLink } from "react-router-dom";

import {
  Home,
  LayoutDashboard,
  Users,
  UserPlus,
  Building2,
  ClipboardList,
  FileText,
  UserCircle,
  X
} from "lucide-react";

const menuItems = [
  { name: "Home", path: "/", icon: Home },
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Student Dashboard", path: "/student-dashboard", icon: Users },
  { name: "Supervisor Dashboard", path: "/supervisor-dashboard", icon: UserCircle },
  { name: "Admin Dashboard", path: "/admin-dashboard", icon: LayoutDashboard },
  { name: "Internship Application", path: "/internship-application", icon: ClipboardList },
  { name: "Placement", path: "/placement", icon: UserPlus },
  { name: "Organizations", path: "/organizations", icon: Building2 },
  { name: "Reports", path: "/reports", icon: FileText },
  { name: "Profile", path: "/profile", icon: UserCircle },
];

function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
        />
      )}

      <aside
        className={`
          fixed md:static top-0 left-0 z-50
          w-64 h-screen bg-slate-900 text-white
          flex flex-col transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        {/* Sidebar Header */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-slate-700">
          <h2 className="font-bold text-lg">Main Menu</h2>

          <button onClick={onClose} className="md:hidden">
            <X size={23} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto p-3">
          <p className="text-xs uppercase tracking-wider text-slate-400 px-3 py-3">
            Navigation
          </p>

          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition ${
                      isActive
                        ? "bg-blue-600 text-white shadow"
                        : "text-slate-300 hover:bg-slate-800 hover:text-white"
                    }`
                  }
                >
                  <Icon size={19} />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-700">
          <p className="text-xs text-slate-400">
            Internship Management System
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Wollo University © 2026
          </p>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
