import React from "react";
import "./TaskCard.css";

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  const handleStatusChange = (newStatus) => {
    onStatusChange(task.id, newStatus);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "#ff4444";
      case "medium":
        return "#ffaa00";
      case "low":
        return "#00aa00";
      default:
        return "#666";
    }
  };

  return (
    <div className="task-card">
      <div className="task-header">
        <h3 className="task-title">{task.title}</h3>
        <div
          className="task-priority"
          style={{ backgroundColor: getPriorityColor(task.priority) }}
        >
          {task.priority}
        </div>
      </div>

      <p className="task-description">{task.description}</p>

      <div className="task-meta">
        <span className="task-assignee">Assigned to: {task.assignee}</span>
        <span className="task-due-date">Due: {task.dueDate}</span>
      </div>

      <div className="task-actions">
        <button onClick={() => onEdit(task)} className="btn-edit">
          Edit
        </button>
        <button onClick={() => onDelete(task.id)} className="btn-delete">
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
