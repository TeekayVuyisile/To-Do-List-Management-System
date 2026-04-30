import { query } from '../config/database.js';

export const User = {
  async findByEmailOrUsername(email, username) {
    const result = await query(
      'SELECT id FROM users WHERE email = $1 OR username = $2',
      [email, username]
    );
    return result.rows[0];
  },

  async findByEmail(email) {
    const result = await query(
      'SELECT id, username, email, password_hash, first_name, last_name FROM users WHERE email = $1',
      [email]
    );
    return result.rows[0];
  },

  async findById(id) {
    const result = await query(
      'SELECT id, username, email, first_name, last_name, created_at FROM users WHERE id = $1',
      [id]
    );
    return result.rows[0];
  },

  async create({ username, email, passwordHash, firstName, lastName }) {
    const result = await query(
      `INSERT INTO users (username, email, password_hash, first_name, last_name) 
       VALUES ($1, $2, $3, $4, $5) 
       RETURNING id, username, email, first_name, last_name, created_at`,
      [username, email, passwordHash, firstName, lastName]
    );
    return result.rows[0];
  },

  async update(id, { firstName, lastName }) {
    const result = await query(
      `UPDATE users 
       SET first_name = COALESCE($1, first_name), 
           last_name = COALESCE($2, last_name),
           updated_at = CURRENT_TIMESTAMP 
       WHERE id = $3 
       RETURNING id, username, email, first_name, last_name, created_at`,
      [firstName, lastName, id]
    );
    return result.rows[0];
  }
};
