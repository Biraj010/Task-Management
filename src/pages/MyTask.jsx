import { useState, useContext } from "react";
import {
  Plus,
  Filter,
  Search,
  Calendar,
  CheckCircle,
  Clock,
  Trash2,
  Edit,
} from "lucide-react";
import { AppContext } from "../contexts/AppContext";
import AddNewTask from "./AddNewTask";

const MyTask = () => {
  const { state, toggleTask, deleteTask } = useContext(AppContext);
  const { tasks } = state;

  const [showAddTask, setShowAddTask] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all"); // all, completed, pending
  const [sortBy, setSortBy] = useState("date"); // date, title, status

  // Filter and search tasks
  const filteredTasks = tasks
    .filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter =
        filterStatus === "all" ||
        (filterStatus === "completed" && task.done) ||
        (filterStatus === "pending" && !task.done);
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "title":
          return a.title.localeCompare(b.title);
        case "status":
          return a.done === b.done ? 0 : a.done ? 1 : -1;
        case "date":
        default:
          return new Date(a.dueDate) - new Date(b.dueDate);
      }
    });

  const completedTasks = tasks.filter((task) => task.done);
  const pendingTasks = tasks.filter((task) => !task.done);

  const handleToggleTask = (taskId) => {
    toggleTask(taskId);
  };

  const handleDeleteTask = (taskId) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      deleteTask(taskId);
    }
  };

  const handleSaveTask = () => {
    // This will be handled by the AddNewTask component
    setShowAddTask(false);
  };

  const getStatusColor = (date) => {
    const taskDate = new Date(date);
    const today = new Date();
    const diffTime = taskDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return "text-red-500"; // Overdue
    if (diffDays === 0) return "text-yellow-500"; // Today
    if (diffDays <= 3) return "text-orange-500"; // Soon
    return "text-green-500"; // Future
  };

  const getStatusIcon = (date) => {
    const taskDate = new Date(date);
    const today = new Date();
    const diffTime = taskDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return "🔴"; // Overdue
    if (diffDays === 0) return "🟡"; // Today
    if (diffDays <= 3) return "🟠"; // Soon
    return "🟢"; // Future
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 lg:p-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-2">
                My Tasks
              </h1>
              <p className="text-gray-600">
                Manage all your tasks in one place
              </p>
            </div>

            {/* Stats */}
            <div className="flex gap-4 text-sm">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {tasks.length}
                </div>
                <div className="text-gray-500">Total</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {completedTasks.length}
                </div>
                <div className="text-gray-500">Completed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">
                  {pendingTasks.length}
                </div>
                <div className="text-gray-500">Pending</div>
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                />
              </div>
            </div>

            {/* Filter */}
            <div className="flex gap-3">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
              >
                <option value="all">All Tasks</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
              >
                <option value="date">Sort by Date</option>
                <option value="title">Sort by Title</option>
                <option value="status">Sort by Status</option>
              </select>

              <button
                onClick={() => setShowAddTask(true)}
                className="flex items-center gap-2 bg-yellow-400 text-black px-6 py-3 rounded-xl font-medium hover:bg-yellow-500 transition-colors"
              >
                <Plus size={20} />
                Add Task
              </button>
            </div>
          </div>
        </div>

        {/* Tasks List */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          {filteredTasks.length === 0 ? (
            <div className="p-12 text-center">
              <div className="text-gray-400 mb-4">
                <CheckCircle size={64} className="mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                {searchTerm || filterStatus !== "all"
                  ? "No tasks found"
                  : "No tasks yet"}
              </h3>
              <p className="text-gray-500 mb-6">
                {searchTerm || filterStatus !== "all"
                  ? "Try adjusting your search or filter criteria"
                  : "Create your first task to get started"}
              </p>
              {!searchTerm && filterStatus === "all" && (
                <button
                  onClick={() => setShowAddTask(true)}
                  className="bg-yellow-400 text-black px-6 py-3 rounded-xl font-medium hover:bg-yellow-500 transition-colors"
                >
                  Create First Task
                </button>
              )}
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {filteredTasks.map((task) => (
                <div
                  key={task.id}
                  className={`p-6 hover:bg-gray-50 transition-colors ${
                    task.done ? "bg-green-50" : ""
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {/* Checkbox */}
                    <button
                      onClick={() => handleToggleTask(task.id)}
                      className={`mt-1 w-5 h-5 rounded-full border-2 flex-shrink-0 transition-colors ${
                        task.done
                          ? "bg-green-500 border-green-500"
                          : "border-gray-300 hover:border-green-400"
                      }`}
                    >
                      {task.done && (
                        <svg
                          className="w-full h-full text-white"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      )}
                    </button>

                    {/* Task Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <h3
                            className={`text-lg font-semibold mb-2 ${
                              task.done
                                ? "line-through text-gray-500"
                                : "text-gray-800"
                            }`}
                          >
                            {task.title}
                          </h3>
                          {task.description && (
                            <p
                              className={`text-gray-600 mb-3 ${
                                task.done ? "line-through" : ""
                              }`}
                            >
                              {task.description}
                            </p>
                          )}

                          {/* Task Meta */}
                          <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-1">
                              <Calendar size={16} className="text-gray-400" />
                              <span className={getStatusColor(task.dueDate)}>
                                {task.dueDate.toLocaleDateString()}
                              </span>
                              <span className="ml-1">
                                {getStatusIcon(task.dueDate)}
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock size={16} className="text-gray-400" />
                              <span
                                className={
                                  task.done ? "text-green-600" : "text-gray-600"
                                }
                              >
                                {task.done ? "Completed" : task.date}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleDeleteTask(task.id)}
                            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete task"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Add Task Modal */}
      {showAddTask && (
        <AddNewTask
          onClose={() => setShowAddTask(false)}
          onSave={handleSaveTask}
        />
      )}
    </div>
  );
};

export default MyTask;
