import { Plus, MessageCircle, User } from "lucide-react";

const Header = ({ onNewTask }) => {
 



  return (
    <header className="bg-white border-b border-gray-200 mx-4 lg:mx-6 my-3 lg:my-4 flex-shrink-0 shadow-sm rounded-2xl">
      <div className="flex items-center justify-between gap-4 py-4 lg:py-5 px-4 lg:px-6">
        {/* Search Bar */}
        <div className="flex-1 max-w-md">
          <input
            type="text"
            placeholder="Search"
            className="w-full rounded-xl bg-gray-100 border-none focus:outline-none focus:ring-2 focus:ring-yellow-400 text-gray-700 placeholder-gray-500 text-base shadow-sm transition-all duration-200 py-3 px-4"
          />
        </div>

        {/* Right side buttons and profile */}
        <div className="flex items-center gap-4 lg:gap-5">
          {/* New Task Button */}
          <button
            onClick={onNewTask}
            className="flex items-center gap-2 bg-yellow-400 text-black rounded-xl font-medium shadow-sm hover:bg-yellow-500 transition-all duration-200 hover:shadow-md px-5 py-3"
          >
            <Plus size={18} />
            <span className="hidden sm:inline text-base">New task</span>
            <span className="sm:hidden text-base">+</span>
          </button>

          {/* Message icon */}
          <button className="text-gray-500 hover:text-gray-700 transition-colors rounded-xl hover:bg-gray-100 p-2">
            <MessageCircle size={20} />
          </button>

          {/* Profile/User icon */}
          <button className="w-10 h-10 lg:w-11 lg:h-11 bg-blue-500 text-white rounded-xl flex items-center justify-center font-semibold text-base shadow-sm hover:shadow-md transition-all duration-200">
            P
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
