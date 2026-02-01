import api from './api'

export const todoService = {
  async getTodos() {
    try {
      const response = await api.get('/todos')
      console.log('getTodos response:', response.data)
      return response.data.data.todos
    } catch (error) {
      console.error('getTodos failed:', error)
      throw error
    }
  },

  async getTodoById(id) {
    try {
      const response = await api.get(`/todos/${id}`)
      console.log('getTodoById response:', response.data)
      return response.data.data.todo
    } catch (error) {
      console.error('getTodoById failed:', error)
      throw error
    }
  },

  async createTodo(todoData) {
  try {
    console.log('Sending createTodo request with data:', todoData);
    console.log('Data type:', typeof todoData);
    console.log('Data keys:', Object.keys(todoData));
    
    const response = await api.post('/todos', todoData);
    console.log('createTodo response:', response.data);
    
    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to create todo');
    }
    
    return response.data.data.todo;
  } catch (error) {
    console.error('createTodo failed:', error);
    console.error('Error response data:', error.response?.data);
    console.error('Error status:', error.response?.status);
    throw error;
  }
},

  async updateTodo(id, todoData) {
    try {
      const response = await api.put(`/todos/${id}`, todoData)
      return response.data.data.todo
    } catch (error) {
      console.error('updateTodo failed:', error)
      throw error
    }
  },

  async deleteTodo(id) {
    try {
      await api.delete(`/todos/${id}`)
    } catch (error) {
      console.error('deleteTodo failed:', error)
      throw error
    }
  },

  async createTask(todoListId, taskData) {
    try {
      const response = await api.post(`/tasks/${todoListId}`, taskData)
      return response.data.data.task
    } catch (error) {
      console.error('createTask failed:', error)
      throw error
    }
  },

  async updateTask(taskId, taskData) {
    try {
      const response = await api.put(`/tasks/${taskId}`, taskData)
      return response.data.data.task
    } catch (error) {
      console.error('updateTask failed:', error)
      throw error
    }
  },

  async toggleTaskCompletion(taskId, isCompleted) {
    try {
      const response = await api.patch(`/tasks/${taskId}/completion`, { isCompleted })
      return response.data.data.task
    } catch (error) {
      console.error('toggleTaskCompletion failed:', error)
      throw error
    }
  },

  async deleteTask(taskId) {
    try {
      await api.delete(`/tasks/${taskId}`)
    } catch (error) {
      console.error('deleteTask failed:', error)
      throw error
    }
  },
}