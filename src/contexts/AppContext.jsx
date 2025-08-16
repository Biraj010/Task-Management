import { createContext, useReducer } from "react";
import { appReducer, initialState } from "../reducers/appReducer";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Helper functions for common actions
  const addTask = (taskData) => {
    dispatch({
      type: "ADD_TASK",
      payload: taskData,
    });
  };

  const deleteTask = (taskId) => {
    dispatch({
      type: "DELETE_TASK",
      payload: { id: taskId },
    });
  };

  const toggleTask = (taskId) => {
    dispatch({
      type: "TOGGLE_TASK",
      payload: { id: taskId },
    });
  };

  const updateTask = (taskId, updates) => {
    dispatch({
      type: "UPDATE_TASK",
      payload: { id: taskId, updates },
    });
  };

  const value = {
    state,
    dispatch,
    addTask,
    deleteTask,
    toggleTask,
    updateTask,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
