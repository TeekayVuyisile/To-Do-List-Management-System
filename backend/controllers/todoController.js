import { query } from '../config/database.js';

// Get all todo lists for user with task counts
export const getUserTodos = async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await query(
      `SELECT 
        tl.id,
        tl.title,
        tl.description,
        tl.created_date,
        tl.deadline_date,
        tl.created_at,
        COUNT(t.id) as total_tasks,
        COUNT(CASE WHEN t.is_completed = true THEN 1 END) as completed_tasks,
        COUNT(CASE WHEN t.is_failed = true THEN 1 END) as failed_tasks
      FROM todo_lists tl
      LEFT JOIN tasks t ON tl.id = t.todo_list_id
      WHERE tl.user_id = $1
      GROUP BY tl.id, tl.title, tl.description, tl.created_date, tl.deadline_date, tl.created_at
      ORDER BY tl.created_date DESC, tl.created_at DESC`,
      [userId]
    );

    const todos = result.rows.map(todo => ({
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

    // Verify todo belongs to user and get todo details
    const todoResult = await query(
      `SELECT 
        tl.id,
        tl.title,
        tl.description,
        tl.created_date,
        tl.deadline_date,
        tl.created_at
      FROM todo_lists tl
      WHERE tl.id = $1 AND tl.user_id = $2`,
      [id, userId]
    );

    if (todoResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Todo list not found',
      });
    }

    // Get all tasks for this todo list
    const tasksResult = await query(
      `SELECT 
        id,
        title,
        description,
        is_completed,
        is_failed,
        deadline_date,
        created_at
      FROM tasks 
      WHERE todo_list_id = $1 
      ORDER BY created_at ASC`,
      [id]
    );

    const todo = todoResult.rows[0];
    const tasks = tasksResult.rows.map(task => ({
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

    console.log('Creating todo for user:', userId, 'with data:', req.body);

    const result = await query(
      `INSERT INTO todo_lists (user_id, title, description, deadline_date) 
       VALUES ($1, $2, $3, $4) 
       RETURNING id, title, description, created_date, deadline_date, created_at`,
      [userId, title, description, deadlineDate]
    );

    const todo = result.rows[0];
    console.log('Todo created in database:', todo);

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

    // Verify todo belongs to user
    const verifyResult = await query(
      'SELECT id FROM todo_lists WHERE id = $1 AND user_id = $2',
      [id, userId]
    );

    if (verifyResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Todo list not found',
      });
    }

    const result = await query(
      `UPDATE todo_lists 
       SET title = COALESCE($1, title), 
           description = COALESCE($2, description),
           deadline_date = COALESCE($3, deadline_date),
           updated_at = CURRENT_TIMESTAMP 
       WHERE id = $4 
       RETURNING id, title, description, created_date, deadline_date, created_at`,
      [title, description, deadlineDate, id]
    );

    const todo = result.rows[0];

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

    // Verify todo belongs to user
    const verifyResult = await query(
      'SELECT id FROM todo_lists WHERE id = $1 AND user_id = $2',
      [id, userId]
    );

    if (verifyResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Todo list not found',
      });
    }

    await query('DELETE FROM todo_lists WHERE id = $1', [id]);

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