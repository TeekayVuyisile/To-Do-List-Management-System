import React, { createContext, useState, useContext } from 'react';
import { todoService } from '../services/todoService';

const TodoContext = createContext();

export const useTodos = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodos must be used within a TodoProvider');
  }
  return context;
};

export const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useState([]);
  const [currentTodo, setCurrentTodo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      const todosData = await todoService.getTodos();
      setTodos(todosData);
      return todosData;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch todos';
      setError(errorMessage);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const getTodoById = async (id) => {
    try {
      setLoading(true);
      setError(null);
      const todo = await todoService.getTodoById(id);
      setCurrentTodo(todo);
      return todo;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch todo';
      setError(errorMessage);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const createTodo = async (todoData) => {
    try {
      setLoading(true);
      setError(null);
      console.log('TodoContext: Creating todo with data:', todoData);
      
      const newTodo = await todoService.createTodo(todoData);
      console.log('TodoContext: Service returned:', newTodo);
      
      if (!newTodo) {
        throw new Error('Todo service returned undefined - check network request');
      }
      
      setTodos(prev => [newTodo, ...prev]);
      return newTodo;
    } catch (error) {
      console.error('TodoContext: Create todo failed:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to create todo';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const updateTodo = async (id, todoData) => {
    try {
      setLoading(true);
      setError(null);
      const updatedTodo = await todoService.updateTodo(id, todoData);
      setTodos(prev => prev.map(todo => todo.id === id ? updatedTodo : todo));
      if (currentTodo && currentTodo.id === id) {
        setCurrentTodo(updatedTodo);
      }
      return updatedTodo;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to update todo';
      setError(errorMessage);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const deleteTodo = async (id) => {
    try {
      setLoading(true);
      setError(null);
      await todoService.deleteTodo(id);
      setTodos(prev => prev.filter(todo => todo.id !== id));
      if (currentTodo && currentTodo.id === id) {
        setCurrentTodo(null);
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to delete todo';
      setError(errorMessage);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const createTask = async (todoListId, taskData) => {
    try {
      setLoading(true);
      setError(null);
      const newTask = await todoService.createTask(todoListId, taskData);
      if (currentTodo && currentTodo.id === todoListId) {
        setCurrentTodo(prev => ({
          ...prev,
          tasks: [...prev.tasks, newTask]
        }));
      }
      await getTodos();
      return newTask;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to create task';
      setError(errorMessage);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateTask = async (taskId, taskData) => {
    try {
      setLoading(true);
      setError(null);
      const updatedTask = await todoService.updateTask(taskId, taskData);
      if (currentTodo) {
        setCurrentTodo(prev => ({
          ...prev,
          tasks: prev.tasks.map(task => 
            task.id === taskId ? updatedTask : task
          )
        }));
      }
      await getTodos();
      return updatedTask;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to update task';
      setError(errorMessage);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const toggleTaskCompletion = async (taskId, isCompleted) => {
    try {
      setLoading(true);
      setError(null);
      const updatedTask = await todoService.toggleTaskCompletion(taskId, isCompleted);
      if (currentTodo) {
        setCurrentTodo(prev => ({
          ...prev,
          tasks: prev.tasks.map(task => 
            task.id === taskId ? updatedTask : task
          )
        }));
      }
      await getTodos();
      return updatedTask;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to update task';
      setError(errorMessage);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const deleteTask = async (taskId) => {
    try {
      setLoading(true);
      setError(null);
      await todoService.deleteTask(taskId);
      if (currentTodo) {
        setCurrentTodo(prev => ({
          ...prev,
          tasks: prev.tasks.filter(task => task.id !== taskId)
        }));
      }
      await getTodos();
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to delete task';
      setError(errorMessage);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const clearError = () => setError(null);
  const clearCurrentTodo = () => setCurrentTodo(null);

  const value = {
    todos,
    currentTodo,
    loading,
    error,
    getTodos,
    getTodoById,
    createTodo,
    updateTodo,
    deleteTodo,
    createTask,
    updateTask,
    toggleTaskCompletion,
    deleteTask,
    clearError,
    clearCurrentTodo,
  };

  return (
    <TodoContext.Provider value={value}>
      {children}
    </TodoContext.Provider>
  );
};

export default TodoContext;