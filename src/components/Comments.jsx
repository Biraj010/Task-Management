import { FiChevronRight } from "react-icons/fi";
import { AiOutlinePlus } from "react-icons/ai";

const Comments = () => {
  const comments = [
    {
      id: 1,
      title: "Market research",
      text: "Find my keynote attached..",
    },
    {
      id: 2,
      title: "Market research",
      text: "I've added the data. Let's check it out toge..",
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 h-auto lg:h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between m-3 mb-2">
        <h2 className="font-semibold text-gray-800 text-sm lg:text-base">
          New comments
        </h2>
      </div>

      {/* Comments List */}
      <div className="flex-1 mx-3 mb-3 lg:flex-1 lg:overflow-y-auto">
        <div className="space-y-1.5 lg:space-y-2">
          {comments.map((comment, i) => (
            <div
              key={i}
              className="flex items-center justify-between border rounded-xl p-2 lg:p-3 cursor-pointer hover:bg-gray-50 transition-colors"
            >
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-gray-800">
                  {comment.title}
                </h3>
                <p className="text-sm text-gray-500 truncate">{comment.text}</p>
              </div>
              <FiChevronRight className="text-gray-400 flex-shrink-0 ml-3 w-4 h-4 lg:w-5 lg:h-5" />
            </div>
          ))}

          {/* Add button */}
          <div className="flex items-center gap-2 text-gray-500 cursor-pointer hover:text-gray-700 transition-colors">
            <AiOutlinePlus className="w-4 h-4 lg:w-5 lg:h-5" />
            <span className="text-sm">Add</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Comments;
