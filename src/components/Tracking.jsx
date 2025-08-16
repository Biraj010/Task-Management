import { BsStopwatch } from "react-icons/bs";
import { FaPause, FaPlay } from "react-icons/fa";
import { MoreVertical } from "lucide-react";

const Tracking = () => {
  const tracking = [
    { title: "Create wireframe", time: "1h 25m 30s", active: true },
    { title: "Slack logo design", time: "30m 18s" },
    { title: "Dashboard design", time: "1h 48m 22s" },
    { title: "Create wireframe", time: "17m 1s" },
    { title: "Mood tracker", time: "15h 5m 58s" },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 h-auto lg:h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between m-3 mb-2">
        <h2 className="font-semibold text-gray-800 text-sm lg:text-base">
          My tracking
        </h2>
        <button className="text-gray-400 hover:text-gray-600">
          <MoreVertical size={16} />
        </button>
      </div>

      {/* Tracking List */}
      <div className="flex-1 mx-3 mb-3 lg:flex-1 lg:overflow-y-auto">
        <div className="space-y-1.5 lg:space-y-2">
          {tracking.map((item, i) => (
            <div
              key={i}
              className={`flex items-center justify-between p-1.5 lg:p-2 rounded-lg ${
                item.active ? "bg-yellow-50 border-l-4 border-yellow-500" : ""
              }`}
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <BsStopwatch
                  className={`flex-shrink-0 w-4 h-4 lg:w-5 lg:h-5 ${
                    item.active ? "text-yellow-500" : "text-gray-400"
                  }`}
                />
                <span className="text-sm text-gray-700 truncate">
                  {item.title}
                </span>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="text-sm font-medium text-gray-700">
                  {item.time}
                </span>
                {item.active ? (
                  <FaPause className="text-yellow-500 cursor-pointer w-4 h-4 lg:w-5 lg:h-5" />
                ) : (
                  <FaPlay className="text-gray-400 cursor-pointer w-4 h-4 lg:w-5 lg:h-5" />
                )}
                <button className="text-gray-400 hover:text-gray-600 transition-colors">
                  <MoreVertical size={12} className="lg:w-4 lg:h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Tracking;
