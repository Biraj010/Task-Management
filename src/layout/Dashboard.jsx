import Calendar from "../components/Calendar";
import TaskList from "../components/TaskList";
import Comments from "../components/Comments";
import Catagories from "../components/Catagories";
import Tracking from "../components/Tracking";

const Dashboard = () => {
  return (
    <main className="flex-1 p-3 lg:p-4 overflow-y-auto lg:overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4 h-full">
        <Calendar />
        <TaskList />
        <Comments />
        <Catagories />
        <Tracking />
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 flex items-center justify-center h-40 lg:h-full">
          <div className="text-center">
            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-xl text-gray-400">+</span>
            </div>
            <p className="text-gray-500 text-sm">Add Widget</p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Dashboard;
