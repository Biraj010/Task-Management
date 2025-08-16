export const initialState = {
  user: null,
  theme: "light",
  tasks: [
    {
      id: 1,
      title: "Finish monthly reporting",
      description: "Complete the monthly financial report",
      done: true,
      date: "Today",
      dueDate: new Date(),
    },
    {
      id: 2,
      title: "Contract signing",
      description: "Sign the new client contract",
      done: false,
      date: "Today",
      dueDate: new Date(),
    },
    {
      id: 3,
      title: "Market overview keynote",
      description: "Prepare presentation for market overview",
      done: false,
      date: "Tomorrow",
      dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000),
    },
    {
      id: 4,
      title: "Project research",
      description: "Research new project requirements",
      done: false,
      date: "Tomorrow",
      dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000),
    },
    {
      id: 5,
      title: "Prepare invoices",
      description: "Generate and send client invoices",
      done: false,
      date: "This week",
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  ],
};

export function appReducer(state, action) {
  switch (action.type) {
    case "ADD_TASK":
      return {
        ...state,
        tasks: [
          ...state.tasks,
          {
            id: Date.now(), // Simple ID generation
            title: action.payload.title,
            description: action.payload.description,
            done: false,
            date: getDateLabel(action.payload.date),
            dueDate: action.payload.date,
          },
        ],
      };

    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload.id),
      };

    case "TOGGLE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id ? { ...task, done: !task.done } : task
        ),
      };

    case "UPDATE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? { ...task, ...action.payload.updates }
            : task
        ),
      };

    default:
      return state;
  }
}

// Helper function to get date label
function getDateLabel(date) {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const taskDate = new Date(date);
  const diffTime = taskDate - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Tomorrow";
  if (diffDays <= 7) return "This week";
  if (diffDays <= 14) return "Next week";
  return taskDate.toLocaleDateString();
}
