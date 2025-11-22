import React from "react";
import TaskCard from "../TaskCard/TaskCard";
import "./TaskColumn.css";

const TaskColumn = ({
  title,
  tasks,
  status,
  onEdit,
  onDelete,
  onStatusChange,
}) => {
  const handleDrop = (e) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData("text/plain");
    onStatusChange(parseInt(taskId), status);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <div
      className="task-column"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <div className="column-header">
        <h2>{title}</h2>
        <span className="task-count">{tasks.length}</span>
      </div>

      <div className="tasks-container">
        {tasks.map((task) => (
          <div
            key={task.id}
            draggable
            onDragStart={(e) => e.dataTransfer.setData("text/plain", task.id)}
          >
            <TaskCard
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onStatusChange={onStatusChange}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskColumn;
