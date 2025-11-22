import React, { createContext, useContext } from "react";
import { useTasks } from "../hooks/useTasks";

// Create the context
const TaskContext = createContext();

// Custom hook to use the context
export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTaskContext must be used within a TaskProvider");
  }
  return context;
};

// Provider component
export const TaskProvider = ({ children }) => {
  const taskData = useTasks();

  return (
    <TaskContext.Provider value={taskData}>{children}</TaskContext.Provider>
  );
};

// This would eliminate the need to pass props down multiple levels
// Components can directly access task data using useTaskContext()
