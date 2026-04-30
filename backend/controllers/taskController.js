import { TodoList } from '../models/TodoList.js';
import { Task } from '../models/Task.js';

// Create new task
export const createTask = async (req, res) => {
  try {
    const { todoListId } = req.params;
    const { title, description, deadlineDate } = req.body;
    const userId = req.user.id;

    // Verify todo list belongs to user
    const todoList = await TodoList.findById(todoListId, userId);

    if (!todoList) {
      return res.status(404).json({
        success: false,
        message: 'Todo list not found',
      });
    }

    // Validate deadline
    if (deadlineDate && todoList.deadline_date) {
      const taskDeadline = new Date(deadlineDate);
      const todoDeadline = new Date(todoList.deadline_date);
      
      if (taskDeadline > todoDeadline) {
        return res.status(400).json({
          success: false,
          message: `Task deadline cannot exceed todo list deadline (${todoDeadline.toLocaleDateString()})`,
        });
      }
    }

    const task = await Task.create({
      todoListId,
      title,
      description,
      deadlineDate
    });

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: {
        task: {
          id: task.id,
          title: task.title,
          description: task.description,
          isCompleted: task.is_completed,
          isFailed: task.is_failed,
          deadlineDate: task.deadline_date,
          createdAt: task.created_at,
        },
      },
    });
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error during task creation',
    });
  }
};

// Update task
export const updateTask = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { title, description, deadlineDate } = req.body;
    const userId = req.user.id;

    // Verify task belongs to user
    const taskData = await Task.findById(taskId, userId);

    if (!taskData) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    // Validate deadline against TodoList deadline
    if (deadlineDate && taskData.todo_deadline) {
      const taskDeadline = new Date(deadlineDate);
      const todoDeadline = new Date(taskData.todo_deadline);
      
      if (taskDeadline > todoDeadline) {
        return res.status(400).json({
          success: false,
          message: `Task deadline cannot exceed todo list deadline (${todoDeadline.toLocaleDateString()})`,
        });
      }
    }

    const task = await Task.update(taskId, { title, description, deadlineDate });

    res.json({
      success: true,
      message: 'Task updated successfully',
      data: {
        task: {
          id: task.id,
          title: task.title,
          description: task.description,
          isCompleted: task.is_completed,
          isFailed: task.is_failed,
          deadlineDate: task.deadline_date,
          createdAt: task.created_at,
        },
      },
    });
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error during task update',
    });
  }
};

// Mark task as completed/incomplete
export const toggleTaskCompletion = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { isCompleted } = req.body;
    const userId = req.user.id;

    // Verify task belongs to user
    const taskExists = await Task.findById(taskId, userId);

    if (!taskExists) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    const task = await Task.toggleCompletion(taskId, isCompleted);

    res.json({
      success: true,
      message: `Task marked as ${isCompleted ? 'completed' : 'incomplete'}`,
      data: {
        task: {
          id: task.id,
          title: task.title,
          description: task.description,
          isCompleted: task.is_completed,
          isFailed: task.is_failed,
          deadlineDate: task.deadline_date,
          createdAt: task.created_at,
        },
      },
    });
  } catch (error) {
    console.error('Toggle task completion error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

// Delete task
export const deleteTask = async (req, res) => {
  try {
    const { taskId } = req.params;
    const userId = req.user.id;

    // Verify task belongs to user
    const taskExists = await Task.findById(taskId, userId);

    if (!taskExists) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    await Task.delete(taskId);

    res.json({
      success: true,
      message: 'Task deleted successfully',
    });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error during task deletion',
    });
  }
};
