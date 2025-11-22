import React from "react";
import { TaskProvider } from "./contexts/TaskContext.jsx";
import TaskDashboard from "./components/TaskDashboard";
import "./styles/main.css";
import "./styles/TaskDashboard.css";

function App() {
  return (
    <TaskProvider>
      <TaskDashboard />
    </TaskProvider>
  );
}

export default App;
