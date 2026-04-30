import { TodoList } from '../models/TodoList.js';
import { Task } from '../models/Task.js';

// Get all todo lists for user with task counts
export const getUserTodos = async (req, res) => {
  try {
    const userId = req.user.id;
    const todosResult = await TodoList.findAllByUserId(userId);

    const todos = todosResult.map(todo => ({
      id: todo.id,
      title: todo.title,
      description: todo.description,
      createdDate: todo.created_date,
      deadlineDate: todo.deadline_date,
      createdAt: todo.created_at,
      stats: {
        total: parseInt(todo.total_tasks),
        completed: parseInt(todo.completed_tasks),
        failed: parseInt(todo.failed_tasks),
        pending: parseInt(todo.total_tasks) - parseInt(todo.completed_tasks) - parseInt(todo.failed_tasks)
      }
    }));

    res.json({
      success: true,
      data: {
        todos,
      },
    });
  } catch (error) {
    console.error('Get user todos error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

// Get single todo list with all tasks
export const getTodoById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const todo = await TodoList.findById(id, userId);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: 'Todo list not found',
      });
    }

    const tasksResult = await Task.findAllByTodoListId(id);

    const tasks = tasksResult.map(task => ({
      id: task.id,
      title: task.title,
      description: task.description,
      isCompleted: task.is_completed,
      isFailed: task.is_failed,
      deadlineDate: task.deadline_date,
      createdAt: task.created_at,
    }));

    res.json({
      success: true,
      data: {
        todo: {
          id: todo.id,
          title: todo.title,
          description: todo.description,
          createdDate: todo.created_date,
          deadlineDate: todo.deadline_date,
          createdAt: todo.created_at,
          tasks,
        },
      },
    });
  } catch (error) {
    console.error('Get todo by id error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

export const createTodo = async (req, res) => {
  try {
    const { title, description, deadlineDate } = req.body;
    const userId = req.user.id;

    const todo = await TodoList.create({
      userId,
      title,
      description,
      deadlineDate
    });

    res.status(201).json({
      success: true,
      message: 'Todo list created successfully',
      data: {
        todo: {
          id: todo.id,
          title: todo.title,
          description: todo.description,
          createdDate: todo.created_date,
          deadlineDate: todo.deadline_date,
          createdAt: todo.created_at,
        },
      },
    });
  } catch (error) {
    console.error('Create todo error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error during todo creation',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Update todo list
export const updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, deadlineDate } = req.body;
    const userId = req.user.id;

    const todo = await TodoList.update(id, userId, { title, description, deadlineDate });

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: 'Todo list not found',
      });
    }

    res.json({
      success: true,
      message: 'Todo list updated successfully',
      data: {
        todo: {
          id: todo.id,
          title: todo.title,
          description: todo.description,
          createdDate: todo.created_date,
          deadlineDate: todo.deadline_date,
          createdAt: todo.created_at,
        },
      },
    });
  } catch (error) {
    console.error('Update todo error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error during todo update',
    });
  }
};

// Delete todo list
export const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const deleted = await TodoList.delete(id, userId);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Todo list not found',
      });
    }

    res.json({
      success: true,
      message: 'Todo list deleted successfully',
    });
  } catch (error) {
    console.error('Delete todo error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error during todo deletion',
    });
  }
};
