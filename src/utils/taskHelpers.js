// Task filtering functions
export const filterTasks = (tasks, filters) => {
  return tasks.filter((task) => {
    // Search filter (title and description)
    if (
      filters.search &&
      !task.title.toLowerCase().includes(filters.search.toLowerCase()) &&
      !task.description.toLowerCase().includes(filters.search.toLowerCase())
    ) {
      return false;
    }

    // Priority filter
    if (filters.priority && task.priority !== filters.priority) {
      return false;
    }

    // Assignee filter
    if (
      filters.assignee &&
      !task.assignee.toLowerCase().includes(filters.assignee.toLowerCase())
    ) {
      return false;
    }

    // Status filter
    if (filters.status && task.status !== filters.status) {
      return false;
    }

    return true;
  });
};

// Task sorting functions
export const sortTasks = (tasks, sortBy, sortOrder = "asc") => {
  const sortedTasks = [...tasks].sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];

    // Handle date sorting
    if (sortBy === "dueDate" || sortBy === "createdAt") {
      aValue = new Date(aValue || "9999-12-31");
      bValue = new Date(bValue || "9999-12-31");
    }

    // Handle priority sorting (high > medium > low)
    if (sortBy === "priority") {
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      aValue = priorityOrder[aValue] || 0;
      bValue = priorityOrder[bValue] || 0;
    }

    // Handle string sorting
    if (typeof aValue === "string" && typeof bValue === "string") {
      aValue = aValue.toLowerCase();
      bValue = bValue.toLowerCase();
    }

    if (aValue < bValue) return sortOrder === "asc" ? -1 : 1;
    if (aValue > bValue) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  return sortedTasks;
};

// Date formatting utilities
export const formatDate = (dateString) => {
  if (!dateString) return "No date set";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export const isOverdue = (dueDate) => {
  if (!dueDate) return false;
  return new Date(dueDate) < new Date();
};

export const getDaysUntilDue = (dueDate) => {
  if (!dueDate) return null;
  const today = new Date();
  const due = new Date(dueDate);
  const diffTime = due - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

// Task validation
export const validateTask = (task) => {
  const errors = {};

  if (!task.title || task.title.trim().length === 0) {
    errors.title = "Title is required";
  }

  if (task.title && task.title.length > 100) {
    errors.title = "Title must be less than 100 characters";
  }

  if (task.description && task.description.length > 500) {
    errors.description = "Description must be less than 500 characters";
  }

  if (!["low", "medium", "high"].includes(task.priority)) {
    errors.priority = "Invalid priority level";
  }

  if (!["todo", "inprogress", "done"].includes(task.status)) {
    errors.status = "Invalid status";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

// Generate task ID
export const generateTaskId = () => {
  return Date.now() + Math.random().toString(36).substr(2, 9);
};

// Export/Import utilities
export const exportTasks = (tasks) => {
  const dataStr = JSON.stringify(tasks, null, 2);
  const dataBlob = new Blob([dataStr], { type: "application/json" });
  const url = URL.createObjectURL(dataBlob);

  const link = document.createElement("a");
  link.href = url;
  link.download = `tasks-export-${new Date().toISOString().split("T")[0]}.json`;
  link.click();

  URL.revokeObjectURL(url);
};

export const importTasks = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const tasks = JSON.parse(e.target.result);
        resolve(tasks);
      } catch (error) {
        reject(new Error("Invalid JSON file"));
      }
    };

    reader.onerror = () => reject(new Error("Error reading file"));
    reader.readAsText(file);
  });
};
