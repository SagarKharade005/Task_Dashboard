import React from "react";
import "./FilterBar.css";

const FilterBar = ({ filters, onFilterChange }) => {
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
          <input
            type="text"
            id="assignee-filter"
            placeholder="Filter by assignee"
            value={filters.assignee}
            onChange={handleAssigneeChange}
          />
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
