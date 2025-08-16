import { AiOutlinePlus } from "react-icons/ai";
import { MoreVertical } from "lucide-react";

const Catagories = () => {
  const categories = [
    {
      icon: "D",
      color: "bg-blue-500",
      title: "Design",
      tasks: "12 tasks",
    },
    {
      icon: "D",
      color: "bg-green-500",
      title: "Development",
      tasks: "8 tasks",
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 h-auto lg:h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between m-3 mb-2">
        <h2 className="font-semibold text-gray-800 text-sm lg:text-base">
          Categories
        </h2>
        <button className="text-gray-400 hover:text-gray-600">
          <MoreVertical size={16} />
        </button>
      </div>

      {/* Categories List */}
      <div className="flex-1 mx-3 mb-3 lg:flex-1 lg:overflow-y-auto">
        <div className="space-y-1.5 lg:space-y-2">
          {categories.map((cat, i) => (
            <div key={i} className="flex items-center justify-between py-1.5">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full ${cat.color} text-white flex items-center justify-center font-semibold text-sm`}
                >
                  {cat.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-gray-700 text-sm font-medium block">
                    {cat.title}
                  </span>
                  <span className="text-gray-500 text-xs">{cat.tasks}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Catagories;
