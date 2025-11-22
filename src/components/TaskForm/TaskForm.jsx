import React, { useState, useEffect } from "react";
import "./TaskForm.css";

const TaskForm = ({ task, onSubmit, onCancel, availableAssignees = [] }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "medium",
    assignee: "",
    dueDate: "",
    status: "todo",
  });

  const [assigneeSearch, setAssigneeSearch] = useState("");
  const [showAssigneeDropdown, setShowAssigneeDropdown] = useState(false);
  const [filteredAssignees, setFilteredAssignees] = useState([]);

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title || "",
        description: task.description || "",
        priority: task.priority || "medium",
        assignee: task.assignee || "",
        dueDate: task.dueDate || "",
        status: task.status || "todo",
      });
      setAssigneeSearch(task.assignee || "");
    }
  }, [task]);

  useEffect(() => {
    // Filter assignees based on search input
    if (assigneeSearch) {
      const filtered = availableAssignees.filter((assignee) =>
        assignee.toLowerCase().includes(assigneeSearch.toLowerCase())
      );
      setFilteredAssignees(filtered);
    } else {
      setFilteredAssignees(availableAssignees);
    }
  }, [assigneeSearch, availableAssignees]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAssigneeChange = (e) => {
    const value = e.target.value;
    setAssigneeSearch(value);
    setFormData((prev) => ({
      ...prev,
      assignee: value,
    }));
    setShowAssigneeDropdown(true);
  };

  const handleAssigneeSelect = (assignee) => {
    setAssigneeSearch(assignee);
    setFormData((prev) => ({
      ...prev,
      assignee: assignee,
    }));
    setShowAssigneeDropdown(false);
  };

  const handleAssigneeFocus = () => {
    setShowAssigneeDropdown(true);
  };

  const handleAssigneeBlur = () => {
    // Delay hiding to allow for clicking on dropdown items
    setTimeout(() => {
      setShowAssigneeDropdown(false);
    }, 200);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <h3>{task ? "Edit Task" : "Create New Task"}</h3>

      <div className="form-group">
        <label htmlFor="title">Title *</label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="3"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="priority">Priority</label>
          <select
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="todo">To Do</option>
            <option value="inprogress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="assignee">Assignee</label>
          <div className="assignee-autocomplete">
            <input
              type="text"
              id="assignee"
              name="assignee"
              value={assigneeSearch}
              onChange={handleAssigneeChange}
              onFocus={handleAssigneeFocus}
              onBlur={handleAssigneeBlur}
              placeholder="Type to search assignees..."
              autoComplete="off"
            />
            {showAssigneeDropdown && filteredAssignees.length > 0 && (
              <div className="assignee-dropdown">
                {filteredAssignees.map((assignee) => (
                  <div
                    key={assignee}
                    className="assignee-option"
                    onClick={() => handleAssigneeSelect(assignee)}
                  >
                    {assignee}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="dueDate">Due Date</label>
          <input
            type="date"
            id="dueDate"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-actions">
        <button type="button" onClick={onCancel} className="btn-cancel">
          Cancel
        </button>
        <button type="submit" className="btn-submit">
          {task ? "Update Task" : "Create Task"}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
