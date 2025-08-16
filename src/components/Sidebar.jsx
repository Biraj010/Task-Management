import { Home, CheckCircle, Bell, Settings, LogOut } from "lucide-react";

const Sidebar = ({ currentPage = "dashboard", onPageChange }) => {
  return (
    <div className="h-full bg-white border-r border-gray-200 flex flex-col relative w-64 lg:w-auto lg:min-w-[250px] flex-shrink-0 rounded-r-2xl shadow-lg">
      {/* Yellow accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-yellow-400 rounded-r-full"></div>

      {/* Header */}
      <div className="flex items-center gap-3 m-6 border-b border-gray-100">
        <div className="flex items-center justify-center w-10 h-10 bg-yellow-400 rounded-full font-bold text-black shadow-sm">
          TM
        </div>
        <h1 className="font-semibold text-lg">Task Management</h1>
      </div>

      {/* Menu */}
      <nav className="flex-1 mx-6 my-4">
        <div className="space-y-2">
          {/* Dashboard */}
          <button
            onClick={() => onPageChange && onPageChange("dashboard")}
            className={`flex items-center gap-3 w-full text-left mx-4 my-3 rounded-xl transition-colors ${
              currentPage === "dashboard"
                ? "bg-yellow-50 border-l-4 border-yellow-400 font-semibold text-black shadow-sm"
                : "hover:bg-gray-50 text-gray-700"
            }`}
          >
            <Home
              size={18}
              className={
                currentPage === "dashboard"
                  ? "text-yellow-500"
                  : "text-gray-500"
              }
            />
            <span className="text-base">Dashboard</span>
          </button>

          {/* My tasks */}
          <button
            onClick={() => onPageChange && onPageChange("mytasks")}
            className={`flex items-center gap-3 w-full text-left mx-4 my-3 rounded-xl transition-colors ${
              currentPage === "mytasks"
                ? "bg-yellow-50 border-l-4 border-yellow-400 font-semibold text-black shadow-sm"
                : "hover:bg-gray-50 text-gray-700"
            }`}
          >
            <CheckCircle
              size={18}
              className={
                currentPage === "mytasks" ? "text-yellow-500" : "text-gray-500"
              }
            />
            <span className="text-base">My tasks</span>
          </button>

          {/* Notifications */}
          <button
            onClick={() => onPageChange && onPageChange("notifications")}
            className={`flex items-center gap-3 w-full text-left mx-4 my-3 rounded-xl transition-colors ${
              currentPage === "notifications"
                ? "bg-yellow-50 border-l-4 border-yellow-400 font-semibold text-black shadow-sm"
                : "hover:bg-gray-50 text-gray-700"
            }`}
          >
            <Bell
              size={18}
              className={
                currentPage === "notifications"
                  ? "text-yellow-500"
                  : "text-gray-500"
              }
            />
            <span className="text-base">Notifications</span>
          </button>
        </div>
      </nav>

      {/* Bottom Menu */}
      <div className="mx-6 my-4 border-t border-gray-100">
        <div className="space-y-2">
          <button
            onClick={() => onPageChange && onPageChange("settings")}
            className={`flex items-center gap-3 w-full text-left mx-4 my-3 rounded-xl transition-colors ${
              currentPage === "settings"
                ? "bg-yellow-50 border-l-4 border-yellow-400 font-semibold text-black shadow-sm"
                : "hover:bg-gray-50 text-gray-700"
            }`}
          >
            <Settings
              size={18}
              className={
                currentPage === "settings" ? "text-yellow-500" : "text-gray-500"
              }
            />
            <span className="text-base">Settings</span>
          </button>
          <button
            onClick={() => onPageChange && onPageChange("logout")}
            className="flex items-center gap-3 w-full text-left mx-4 my-3 hover:bg-gray-50 rounded-xl transition-colors text-gray-700"
          >
            <LogOut size={18} className="text-gray-500" />
            <span className="text-base">Log out</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
