import { useState, useEffect } from "react";
import { initialTasks } from "../data/initialTasks";
import { filterTasks, sortTasks } from "../utils/taskHelpers";

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    priority: "",
    assignee: "",
    status: "",
  });
  const [sortBy, setSortBy] = useState("dueDate");
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    // Load initial tasks or from localStorage
    const savedTasks = localStorage.getItem("taskDashboard_tasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    } else {
      setTasks(initialTasks);
    }
  }, []);

  useEffect(() => {
    // Save tasks to localStorage whenever tasks change
    localStorage.setItem("taskDashboard_tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (taskData) => {
    const newTask = {
      ...taskData,
      id: Date.now(),
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const updateTask = (taskId, taskData) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? { ...task, ...taskData, updatedAt: new Date().toISOString() }
          : task
      )
    );
  };

  const deleteTask = (taskId) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  };

  const updateTaskStatus = (taskId, newStatus) => {
    updateTask(taskId, { status: newStatus });
  };

  const updateFilter = (filterType, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: value,
    }));
  };

  const updateSort = (field, order = "asc") => {
    setSortBy(field);
    setSortOrder(order);
  };

  // Get filtered and sorted tasks
  const getFilteredTasks = () => {
    let filteredTasks = filterTasks(tasks, filters);
    return sortTasks(filteredTasks, sortBy, sortOrder);
  };

  // Get tasks by status
  const getTasksByStatus = (status) => {
    const filteredTasks = getFilteredTasks();
    return filteredTasks.filter((task) => task.status === status);
  };

  // Get task statistics
  const getTaskStats = () => {
    const filteredTasks = getFilteredTasks();
    return {
      total: filteredTasks.length,
      todo: filteredTasks.filter((t) => t.status === "todo").length,
      inprogress: filteredTasks.filter((t) => t.status === "inprogress").length,
      done: filteredTasks.filter((t) => t.status === "done").length,
      highPriority: filteredTasks.filter((t) => t.priority === "high").length,
    };
  };

  // Get unique assignees for filter dropdown
  const getUniqueAssignees = () => {
    const assignees = tasks.map((task) => task.assignee).filter(Boolean);
    return [...new Set(assignees)].sort();
  };

  return {
    tasks: getFilteredTasks(),
    filters,
    sortBy,
    sortOrder,
    addTask,
    updateTask,
    deleteTask,
    updateTaskStatus,
    updateFilter,
    updateSort,
    getTasksByStatus,
    getTaskStats,
    getUniqueAssignees,
  };
};
