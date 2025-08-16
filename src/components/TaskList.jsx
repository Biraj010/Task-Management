import { useContext } from "react";
import { MoreVertical } from "lucide-react";
import { Trash } from "lucide-react";
import { AppContext } from "../contexts/AppContext";

const TaskList = () => {
  const { state, toggleTask, deleteTask } = useContext(AppContext);
  const { tasks } = state;

  const handleToggleTask = (taskId) => {
    toggleTask(taskId);
  };

  const handleDeleteTask = (taskId) => {
    deleteTask(taskId);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 h-auto lg:h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between m-3 mb-2">
        <h2 className="font-semibold text-gray-800 text-sm lg:text-base">
          My tasks ({tasks.length})
        </h2>
        <button className="text-gray-400 hover:text-gray-600">
          <MoreVertical size={16} />
        </button>
      </div>

      {/* Task List */}
      <div className="flex-1 mx-3 mb-3 lg:flex-1 lg:overflow-y-auto">
        <div className="space-y-1.5 lg:space-y-2">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center justify-between py-1.5"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <button
                  onClick={() => handleToggleTask(task.id)}
                  className={`w-4 h-4 rounded-full border-2 flex-shrink-0 transition-colors ${
                    task.done
                      ? "bg-yellow-400 border-yellow-400"
                      : "border-gray-300 hover:border-yellow-400"
                  }`}
                >
                  {task.done && (
                    <svg
                      className="w-full h-full text-black"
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
                <span
                  className={`text-sm truncate ${
                    task.done ? "line-through text-gray-400" : "text-gray-700"
                  }`}
                >
                  {task.title}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`text-sm flex-shrink-0 ml-3 ${
                    task.date === "Today" ? "text-yellow-500" : "text-gray-400"
                  }`}
                >
                  {task.date}
                </span>
                <button
                  onClick={() => handleDeleteTask(task.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Trash size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TaskList;
