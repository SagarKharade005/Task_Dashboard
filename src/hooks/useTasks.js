import { useState, useEffect, useMemo, useCallback } from "react";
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

  const addTask = useCallback((taskData) => {
    const newTask = {
      ...taskData,
      id: Date.now(),
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [...prev, newTask]);
  }, []);

  const updateTask = useCallback((taskId, taskData) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? { ...task, ...taskData, updatedAt: new Date().toISOString() }
          : task
      )
    );
  }, []);

  const deleteTask = useCallback((taskId) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  }, []);

  const updateTaskStatus = useCallback((taskId, newStatus) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? { ...task, status: newStatus, updatedAt: new Date().toISOString() }
          : task
      )
    );
  }, []);

  const updateFilter = useCallback((filterType, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: value,
    }));
  }, []);

  const updateSort = useCallback((field, order = "asc") => {
    setSortBy(field);
    setSortOrder(order);
  }, []);

  // Get filtered and sorted tasks using useMemo for proper re-rendering
  const filteredTasks = useMemo(() => {
    let filtered = filterTasks(tasks, filters);
    return sortTasks(filtered, sortBy, sortOrder);
  }, [tasks, filters, sortBy, sortOrder]);

  // Get tasks by status
  const getTasksByStatus = useCallback(
    (status) => {
      return filteredTasks.filter((task) => task.status === status);
    },
    [filteredTasks]
  );

  // Get task statistics
  const getTaskStats = useCallback(() => {
    return {
      total: filteredTasks.length,
      todo: filteredTasks.filter((t) => t.status === "todo").length,
      inprogress: filteredTasks.filter((t) => t.status === "inprogress").length,
      done: filteredTasks.filter((t) => t.status === "done").length,
      highPriority: filteredTasks.filter((t) => t.priority === "high").length,
    };
  }, [filteredTasks]);

  // Get unique assignees for filter dropdown
  const getUniqueAssignees = useCallback(() => {
    const assignees = tasks.map((task) => task.assignee).filter(Boolean);
    return [...new Set(assignees)].sort();
  }, [tasks]);

  return {
    tasks: filteredTasks,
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
