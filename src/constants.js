// Application constants

// Task statuses
export const TASK_STATUSES = {
  TODO: "todo",
  IN_PROGRESS: "inprogress",
  DONE: "done",
};

// Task priorities
export const TASK_PRIORITIES = {
  LOW: "low",
  MEDIUM: "medium",
  HIGH: "high",
};

// Priority colors
export const PRIORITY_COLORS = {
  [TASK_PRIORITIES.HIGH]: "#e74c3c",
  [TASK_PRIORITIES.MEDIUM]: "#f39c12",
  [TASK_PRIORITIES.LOW]: "#27ae60",
};

// Status labels
export const STATUS_LABELS = {
  [TASK_STATUSES.TODO]: "To Do",
  [TASK_STATUSES.IN_PROGRESS]: "In Progress",
  [TASK_STATUSES.DONE]: "Done",
};

// Priority labels
export const PRIORITY_LABELS = {
  [TASK_PRIORITIES.LOW]: "Low",
  [TASK_PRIORITIES.MEDIUM]: "Medium",
  [TASK_PRIORITIES.HIGH]: "High",
};

// Sort options
export const SORT_OPTIONS = {
  DUE_DATE: "dueDate",
  CREATED_AT: "createdAt",
  PRIORITY: "priority",
  TITLE: "title",
  ASSIGNEE: "assignee",
};

// Sort order
export const SORT_ORDER = {
  ASC: "asc",
  DESC: "desc",
};

// Local storage keys
export const STORAGE_KEYS = {
  TASKS: "taskDashboard_tasks",
  FILTERS: "taskDashboard_filters",
  PREFERENCES: "taskDashboard_preferences",
};

// API endpoints (for future backend integration)
export const API_ENDPOINTS = {
  TASKS: "/api/tasks",
  USERS: "/api/users",
  PROJECTS: "/api/projects",
};

// Validation rules
export const VALIDATION_RULES = {
  TASK_TITLE_MAX_LENGTH: 100,
  TASK_DESCRIPTION_MAX_LENGTH: 500,
  ASSIGNEE_MAX_LENGTH: 50,
};

// Date formats
export const DATE_FORMATS = {
  DISPLAY: "MMM dd, yyyy",
  INPUT: "yyyy-MM-dd",
  FULL: "MMMM dd, yyyy HH:mm",
};

// Drag and drop types
export const DND_TYPES = {
  TASK_CARD: "TASK_CARD",
};

// Theme colors
export const THEME_COLORS = {
  PRIMARY: "#3498db",
  SECONDARY: "#95a5a6",
  SUCCESS: "#27ae60",
  DANGER: "#e74c3c",
  WARNING: "#f39c12",
  INFO: "#17a2b8",
  LIGHT: "#f8f9fa",
  DARK: "#2c3e50",
};

// Breakpoints for responsive design
export const BREAKPOINTS = {
  XS: "0px",
  SM: "576px",
  MD: "768px",
  LG: "992px",
  XL: "1200px",
  XXL: "1400px",
};

// Animation durations
export const ANIMATION_DURATION = {
  FAST: "150ms",
  NORMAL: "300ms",
  SLOW: "500ms",
};

// Default filter values
export const DEFAULT_FILTERS = {
  search: "",
  priority: "",
  assignee: "",
  status: "",
};

// Items per page for pagination
export const ITEMS_PER_PAGE = 10;

// Maximum file size for imports (in bytes)
export const MAX_IMPORT_FILE_SIZE = 1024 * 1024; // 1MB
