import React, { useState } from "react";
import TaskColumn from "./components/TaskColumn/TaskColumn";
import TaskForm from "./components/TaskForm/TaskForm";
import SearchBar from "./components/SearchBar/SearchBar";
import FilterBar from "./components/FilterBar/FilterBar";
import Modal from "./components/Modal/Modal";
import { useTasks } from "./hooks/useTasks";
import { TASK_STATUSES, STATUS_LABELS } from "./constants";
import "./styles/main.css";
import "./styles/TaskDashboard.css";

function App() {
  const {
    tasks,
    filters,
    addTask,
    updateTask,
    deleteTask,
    updateTaskStatus,
    updateFilter,
    getTasksByStatus,
    getTaskStats,
    getUniqueAssignees,
  } = useTasks();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const handleCreateTask = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleSubmitTask = (taskData) => {
    if (editingTask) {
      updateTask(editingTask.id, taskData);
    } else {
      addTask(taskData);
    }
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const handleDeleteTask = (taskId) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      deleteTask(taskId);
    }
  };

  const handleSearch = (searchTerm) => {
    updateFilter("search", searchTerm);
  };

  const handleFilterChange = (filterType, value) => {
    updateFilter(filterType, value);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const stats = getTaskStats();

  return (
    <div className="task-dashboard">
      <header className="dashboard-header">
        <div className="container">
          <div className="header-content">
            <h1 className="header-title">Task Dashboard</h1>
            <div className="header-actions">
              <button onClick={handleCreateTask} className="btn btn-primary">
                + New Task
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="container">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">Total Tasks</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.todo}</div>
            <div className="stat-label">To Do</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.inprogress}</div>
            <div className="stat-label">In Progress</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.done}</div>
            <div className="stat-label">Completed</div>
          </div>
        </div>

        <div className="dashboard-controls">
          <div className="controls-top">
            <div className="search-and-filters">
              <SearchBar
                onSearch={handleSearch}
                placeholder="Search tasks..."
              />
              <FilterBar
                filters={filters}
                onFilterChange={handleFilterChange}
                availableAssignees={getUniqueAssignees()}
              />
            </div>
          </div>
        </div>

        <div className="task-board">
          {Object.values(TASK_STATUSES).map((status) => (
            <TaskColumn
              key={status}
              title={STATUS_LABELS[status]}
              tasks={getTasksByStatus(status)}
              status={status}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
              onStatusChange={updateTaskStatus}
            />
          ))}
        </div>
      </main>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingTask ? "Edit Task" : "Create New Task"}
      >
        <TaskForm
          task={editingTask}
          onSubmit={handleSubmitTask}
          onCancel={handleCloseModal}
          availableAssignees={getUniqueAssignees()}
        />
      </Modal>
    </div>
  );
}

export default App;
