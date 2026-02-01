import api from './api'

export const todoService = {
  async getTodos() {
    const response = await api.get('/todos')
    return response.data.data.todos
  },

  async getTodoById(id) {
    const response = await api.get(`/todos/${id}`)
    return response.data.data.todo
  },

  async createTodo(todoData) {
    try {
      console.log('TodoService: Sending create todo request with data:', todoData);
      const response = await api.post('/todos', todoData);
      console.log('TodoService: Create todo response:', response.data);
      return response.data.data.todo;
    } catch (error) {
      console.error('TodoService: Create todo API call failed:', error);
      console.error('TodoService: Error details:', error.response?.data);
      throw error;
    }
  },

  async updateTodo(id, todoData) {
    const response = await api.put(`/todos/${id}`, todoData)
    return response.data.data.todo
  },

  async deleteTodo(id) {
    await api.delete(`/todos/${id}`)
  },

  async createTask(todoListId, taskData) {
    const response = await api.post(`/tasks/${todoListId}`, taskData)
    return response.data.data.task
  },

  async updateTask(taskId, taskData) {
    const response = await api.put(`/tasks/${taskId}`, taskData)
    return response.data.data.task
  },

  async toggleTaskCompletion(taskId, isCompleted) {
    const response = await api.patch(`/tasks/${taskId}/completion`, { isCompleted })
    return response.data.data.task
  },

  async deleteTask(taskId) {
    await api.delete(`/tasks/${taskId}`)
  },
}