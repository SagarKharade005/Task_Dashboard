import React, { useCallback, useMemo } from "react";
import { useTaskContext } from "../contexts/TaskContext.jsx";
import { useModal } from "../hooks/customHooks";
import TaskColumn from "./TaskColumn/TaskColumn";
import TaskForm from "./TaskForm/TaskForm";
import SearchBar from "./SearchBar/SearchBar";
import FilterBar from "./FilterBar/FilterBar";
import Modal from "./Modal/Modal";
import { TASK_STATUSES, STATUS_LABELS } from "../constants";

const TaskDashboard = () => {
  const {
    getTasksByStatus,
    getTaskStats,
    addTask,
    updateTask,
    deleteTask,
    updateTaskStatus,
    updateFilter,
  } = useTaskContext();

  const taskModal = useModal();

  const handleCreateTask = () => {
    taskModal.openModal(null);
  };

  const handleEditTask = (task) => {
    taskModal.openModal(task);
  };

  const handleSubmitTask = (taskData) => {
    if (taskModal.data) {
      // Editing existing task
      updateTask(taskModal.data.id, taskData);
    } else {
      // Creating new task
      addTask(taskData);
    }
    taskModal.closeModal();
  };

  const handleDeleteTask = (taskId) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      deleteTask(taskId);
    }
  };

  const handleSearch = useCallback(
    (searchTerm) => {
      updateFilter("search", searchTerm);
    },
    [updateFilter]
  );

  const handleFilterChange = useCallback(
    (filterType, value) => {
      updateFilter(filterType, value);
    },
    [updateFilter]
  );

  const stats = useMemo(() => getTaskStats(), [getTaskStats]);

  // Memoize tasks for each status to prevent unnecessary re-renders
  const tasksByStatus = useMemo(() => {
    const result = {};
    Object.values(TASK_STATUSES).forEach((status) => {
      result[status] = getTasksByStatus(status);
    });
    return result;
  }, [getTasksByStatus]);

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
              <FilterBar />
            </div>
          </div>
        </div>

        <div className="task-board">
          {Object.values(TASK_STATUSES).map((status) => (
            <TaskColumn
              key={status}
              title={STATUS_LABELS[status]}
              tasks={tasksByStatus[status]}
              status={status}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
              onStatusChange={updateTaskStatus}
            />
          ))}
        </div>
      </main>

      <Modal
        isOpen={taskModal.isOpen}
        onClose={taskModal.closeModal}
        title={taskModal.data ? "Edit Task" : "Create New Task"}
      >
        <TaskForm
          task={taskModal.data}
          onSubmit={handleSubmitTask}
          onCancel={taskModal.closeModal}
        />
      </Modal>
    </div>
  );
};

export default TaskDashboard;
