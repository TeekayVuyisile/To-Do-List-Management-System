import { query } from '../config/database.js';

export const TodoList = {
  async findAllByUserId(userId) {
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
    return result.rows;
  },

  async findById(id, userId) {
    const result = await query(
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
    return result.rows[0];
  },

  async create({ userId, title, description, deadlineDate }) {
    const result = await query(
      `INSERT INTO todo_lists (user_id, title, description, deadline_date) 
       VALUES ($1, $2, $3, $4) 
       RETURNING id, title, description, created_date, deadline_date, created_at`,
      [userId, title, description, deadlineDate]
    );
    return result.rows[0];
  },

  async update(id, userId, { title, description, deadlineDate }) {
    const result = await query(
      `UPDATE todo_lists 
       SET title = COALESCE($1, title), 
           description = COALESCE($2, description),
           deadline_date = COALESCE($3, deadline_date),
           updated_at = CURRENT_TIMESTAMP 
       WHERE id = $4 AND user_id = $5
       RETURNING id, title, description, created_date, deadline_date, created_at`,
      [title, description, deadlineDate, id, userId]
    );
    return result.rows[0];
  },

  async delete(id, userId) {
    const result = await query(
      'DELETE FROM todo_lists WHERE id = $1 AND user_id = $2 RETURNING id',
      [id, userId]
    );
    return result.rowCount > 0;
  }
};
