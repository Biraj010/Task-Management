import { useState, useContext } from "react";
import { Menu, X } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { AppContext } from "../contexts/AppContext";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import AddNewTask from "../pages/AddNewTask";

const Layout = ({ children }) => {
  const { addTask } = useContext(AppContext);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showAddTask, setShowAddTask] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleNewTask = () => {
    setShowAddTask(true);
  };

  const handleCloseAddTask = () => {
    setShowAddTask(false);
  };

  const handleSaveTask = (taskData) => {
    addTask(taskData);
    setShowAddTask(false);
  };

  const handlePageChange = (page) => {
    setSidebarOpen(false); // Close mobile sidebar when navigating
    switch (page) {
      case "dashboard":
        navigate("/dashboard");
        break;
      case "mytasks":
        navigate("/mytasks");
        break;
      case "notifications":
        navigate("/notifications");
        break;
      case "settings":
        navigate("/settings");
        break;
      case "logout":
        navigate("/logout");
        break;
      default:
        navigate("/dashboard");
    }
  };

  // Determine current page based on location
  const getCurrentPage = () => {
    const path = location.pathname;
    if (path === "/dashboard") return "dashboard";
    if (path === "/mytasks") return "mytasks";
    if (path === "/notifications") return "notifications";
    if (path === "/settings") return "settings";
    return "dashboard";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 bg-white rounded-lg shadow-md"
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div className="flex flex-col lg:flex-row">
        {/* Sidebar */}
        <div
          className={`fixed lg:static inset-y-0 left-0 z-40 transform ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          } lg:translate-x-0 transition-transform duration-300 ease-in-out`}
        >
          <Sidebar currentPage={getCurrentPage()} onPageChange={handlePageChange} />
        </div>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main content */}
        <div className="flex-1 flex flex-col">
          <Header onNewTask={handleNewTask} />
          {children}
        </div>
      </div>

      {/* Add New Task Modal */}
      {showAddTask && (
        <AddNewTask onClose={handleCloseAddTask} onSave={handleSaveTask} />
      )}
    </div>
  );
};

export default Layout;
