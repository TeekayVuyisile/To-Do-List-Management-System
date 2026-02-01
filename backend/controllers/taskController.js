import { query } from '../config/database.js';

// Create new task
export const createTask = async (req, res) => {
  try {
    const { todoListId } = req.params;
    const { title, description, deadlineDate } = req.body;
    const userId = req.user.id;

    // Verify todo list belongs to user
    const verifyResult = await query(
      'SELECT id FROM todo_lists WHERE id = $1 AND user_id = $2',
      [todoListId, userId]
    );

    if (verifyResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Todo list not found',
      });
    }

    const result = await query(
      `INSERT INTO tasks (todo_list_id, title, description, deadline_date) 
       VALUES ($1, $2, $3, $4) 
       RETURNING id, title, description, is_completed, is_failed, deadline_date, created_at`,
      [todoListId, title, description, deadlineDate]
    );

    const task = result.rows[0];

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
    const verifyResult = await query(
      `SELECT t.id 
       FROM tasks t 
       JOIN todo_lists tl ON t.todo_list_id = tl.id 
       WHERE t.id = $1 AND tl.user_id = $2`,
      [taskId, userId]
    );

    if (verifyResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    const result = await query(
      `UPDATE tasks 
       SET title = COALESCE($1, title), 
           description = COALESCE($2, description),
           deadline_date = COALESCE($3, deadline_date),
           updated_at = CURRENT_TIMESTAMP 
       WHERE id = $4 
       RETURNING id, title, description, is_completed, is_failed, deadline_date, created_at`,
      [title, description, deadlineDate, taskId]
    );

    const task = result.rows[0];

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
    const verifyResult = await query(
      `SELECT t.id 
       FROM tasks t 
       JOIN todo_lists tl ON t.todo_list_id = tl.id 
       WHERE t.id = $1 AND tl.user_id = $2`,
      [taskId, userId]
    );

    if (verifyResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    const result = await query(
      `UPDATE tasks 
       SET is_completed = $1, 
           updated_at = CURRENT_TIMESTAMP 
       WHERE id = $2 
       RETURNING id, title, description, is_completed, is_failed, deadline_date, created_at`,
      [isCompleted, taskId]
    );

    const task = result.rows[0];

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
    const verifyResult = await query(
      `SELECT t.id 
       FROM tasks t 
       JOIN todo_lists tl ON t.todo_list_id = tl.id 
       WHERE t.id = $1 AND tl.user_id = $2`,
      [taskId, userId]
    );

    if (verifyResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    await query('DELETE FROM tasks WHERE id = $1', [taskId]);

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