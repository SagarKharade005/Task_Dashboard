import React, { useState, useEffect, useMemo } from "react";
import { useTaskContext } from "../../contexts/TaskContext.jsx";
import { useForm } from "../../hooks/customHooks";
import "./TaskForm.css";

const TaskForm = ({ task, onSubmit, onCancel }) => {
  const { getUniqueAssignees } = useTaskContext();

  const initialFormData = useMemo(
    () => ({
      title: "",
      description: "",
      priority: "medium",
      assignee: "",
      dueDate: "",
      status: "todo",
    }),
    []
  );

  const validationRules = useMemo(
    () => ({
      // title: (value) => (!value?.trim() ? "Title is required" : null),
      // assignee: (value) => (!value?.trim() ? "Assignee is required" : null),
    }),
    []
  );

  const { values, errors, handleChange, validateAll, reset } = useForm(
    initialFormData,
    validationRules
  );

  const [assigneeSearch, setAssigneeSearch] = useState("");
  const [showAssigneeDropdown, setShowAssigneeDropdown] = useState(false);
  const [filteredAssignees, setFilteredAssignees] = useState([]);

  const availableAssignees = useMemo(
    () => getUniqueAssignees(),
    [getUniqueAssignees]
  );

  useEffect(() => {
    if (task) {
      // When editing a task, populate the form - use setValues directly
      const taskFormData = {};
      Object.keys(initialFormData).forEach((key) => {
        if (task[key] !== undefined) {
          taskFormData[key] = task[key];
        }
      });
      // Use reset with new values instead of handleChange
      reset(taskFormData);
      setAssigneeSearch(task.assignee || "");
    } else {
      // When creating new task, reset form
      reset();
      setAssigneeSearch("");
    }
  }, [task, reset]);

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

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    handleChange(name, value);
  };

  const handleAssigneeChange = (e) => {
    const value = e.target.value;
    setAssigneeSearch(value);
    handleChange("assignee", value);
    setShowAssigneeDropdown(true);
  };

  const handleAssigneeSelect = (assignee) => {
    setAssigneeSearch(assignee);
    handleChange("assignee", assignee);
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
    const isValid = validateAll();
    if (isValid) {
      onSubmit(values);
    }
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
          value={values.title}
          onChange={handleFormChange}
          required
        />
        {errors.title && <span className="error-message">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={values.description}
          onChange={handleFormChange}
          rows="3"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="priority">Priority</label>
          <select
            id="priority"
            name="priority"
            value={values.priority}
            onChange={handleFormChange}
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
            value={values.status}
            onChange={handleFormChange}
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
            {errors.assignee && (
              <span className="error-message">{errors.assignee}</span>
            )}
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
            value={values.dueDate}
            onChange={handleFormChange}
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
