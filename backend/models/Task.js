import { query } from '../config/database.js';

export const Task = {
  async findAllByTodoListId(todoListId) {
    const result = await query(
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
      [todoListId]
    );
    return result.rows;
  },

  async findById(id, userId) {
    const result = await query(
      `SELECT t.*, tl.deadline_date as todo_deadline
       FROM tasks t 
       JOIN todo_lists tl ON t.todo_list_id = tl.id 
       WHERE t.id = $1 AND tl.user_id = $2`,
      [id, userId]
    );
    return result.rows[0];
  },

  async create({ todoListId, title, description, deadlineDate }) {
    const result = await query(
      `INSERT INTO tasks (todo_list_id, title, description, deadline_date) 
       VALUES ($1, $2, $3, $4) 
       RETURNING id, title, description, is_completed, is_failed, deadline_date, created_at`,
      [todoListId, title, description, deadlineDate]
    );
    return result.rows[0];
  },

  async update(id, { title, description, deadlineDate }) {
    const result = await query(
      `UPDATE tasks 
       SET title = COALESCE($1, title), 
           description = COALESCE($2, description),
           deadline_date = COALESCE($3, deadline_date),
           updated_at = CURRENT_TIMESTAMP 
       WHERE id = $4 
       RETURNING id, title, description, is_completed, is_failed, deadline_date, created_at`,
      [title, description, deadlineDate, id]
    );
    return result.rows[0];
  },

  async toggleCompletion(id, isCompleted) {
    const result = await query(
      `UPDATE tasks 
       SET is_completed = $1, 
           updated_at = CURRENT_TIMESTAMP 
       WHERE id = $2 
       RETURNING id, title, description, is_completed, is_failed, deadline_date, created_at`,
      [isCompleted, id]
    );
    return result.rows[0];
  },

  async delete(id) {
    const result = await query('DELETE FROM tasks WHERE id = $1 RETURNING id', [id]);
    return result.rowCount > 0;
  }
};
