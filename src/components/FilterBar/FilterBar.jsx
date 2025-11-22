import React from "react";
import { useTaskContext } from "../../contexts/TaskContext.jsx";
import "./FilterBar.css";

const FilterBar = ({ onFilterChange }) => {
  const { filters, getUniqueAssignees } = useTaskContext();

  const handlePriorityChange = (e) => {
    onFilterChange("priority", e.target.value);
  };

  const handleAssigneeChange = (e) => {
    onFilterChange("assignee", e.target.value);
  };

  const handleStatusChange = (e) => {
    onFilterChange("status", e.target.value);
  };

  const clearFilters = () => {
    onFilterChange("priority", "");
    onFilterChange("assignee", "");
    onFilterChange("status", "");
  };

  const availableAssignees = getUniqueAssignees();

  return (
    <div className="filter-bar">
      <h3>Filters</h3>

      <div className="filter-controls">
        <div className="filter-group">
          <label htmlFor="priority-filter">Priority</label>
          <select
            id="priority-filter"
            value={filters.priority}
            onChange={handlePriorityChange}
          >
            <option value="">All Priorities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="assignee-filter">Assignee</label>
          <select
            id="assignee-filter"
            value={filters.assignee}
            onChange={handleAssigneeChange}
          >
            <option value="">All Assignees</option>
            {availableAssignees.map((assignee) => (
              <option key={assignee} value={assignee}>
                {assignee}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="status-filter">Status</label>
          <select
            id="status-filter"
            value={filters.status}
            onChange={handleStatusChange}
          >
            <option value="">All Statuses</option>
            <option value="todo">To Do</option>
            <option value="inprogress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>

        <button onClick={clearFilters} className="btn-clear-filters">
          Clear Filters
        </button>
      </div>
    </div>
  );
};

export default FilterBar;
