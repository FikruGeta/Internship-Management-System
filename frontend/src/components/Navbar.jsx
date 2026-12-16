
import { Menu, Bell, UserCircle, LogOut } from "lucide-react";

function Navbar({ onMenuClick }) {
  return (
    <nav className="h-16 bg-white border-b border-gray-200 px-4 md:px-6 flex items-center justify-between shadow-sm">

      {/* Left Section */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 rounded-lg hover:bg-gray-100"
        >
          <Menu size={24} />
        </button>

        <div className="flex items-center gap-2">
          <div className="bg-blue-700 text-white p-2 rounded-lg">
            <span className="font-bold text-lg">WU</span>
          </div>

          <div>
            <h1 className="font-bold text-gray-800 text-sm md:text-lg">
              Internship Management
            </h1>
            <p className="text-xs text-gray-500">
              Wollo University
            </p>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3 md:gap-5">

        <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-full">
          <Bell size={22} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        <div className="hidden sm:flex items-center gap-2">
          <UserCircle size={30} className="text-blue-700" />

          <div>
            <p className="text-sm font-semibold text-gray-800">
              Administrator
            </p>
            <p className="text-xs text-gray-500">
              System User
            </p>
          </div>
        </div>

        <button
          onClick={() => window.location.href = "/login"}
          className="flex items-center gap-2 text-red-600 hover:bg-red-50 p-2 rounded-lg"
        >
          <LogOut size={19} />
          <span className="hidden md:inline text-sm">Logout</span>
        </button>

      </div>
    </nav>
  );
}

export default Navbar;
