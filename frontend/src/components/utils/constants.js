export const PRIORITIES = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high'
};

export const TASK_STATUS = {
  PENDING: 'pending',
  COMPLETED: 'completed',
  FAILED: 'failed'
};

export const LOCAL_STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user'
};

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    PROFILE: '/auth/profile'
  },
  TODOS: {
    BASE: '/todos',
    BY_ID: (id) => `/todos/${id}`
  },
  TASKS: {
    BASE: '/tasks',
    BY_ID: (id) => `/tasks/${id}`,
    COMPLETION: (id) => `/tasks/${id}/completion`
  }
};