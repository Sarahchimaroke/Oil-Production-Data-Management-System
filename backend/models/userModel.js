// models/userModel.js - User model for CRUD operations
const pool = require('../config/db');

// Create a new user
const createUser = async (name, email, role, password) => {
  const query = `
    INSERT INTO users (name, email, role, password)
    VALUES ($1, $2, $3, $4)
    RETURNING user_id, name, email, role
  `;
  const values = [name, email, role, password];
  const result = await pool.query(query, values);
  return result.rows[0];
};

// Get user by email
const getUserByEmail = async (email) => {
  const query = 'SELECT * FROM users WHERE email = $1';
  const result = await pool.query(query, [email]);
  return result.rows[0];
};

// Get user by ID
const getUserById = async (userId) => {
  const query = 'SELECT user_id, name, email, role FROM users WHERE user_id = $1';
  const result = await pool.query(query, [userId]);
  return result.rows[0];
};

// Get all users (for admin)
const getAllUsers = async () => {
  const query = 'SELECT user_id, name, email, role FROM users';
  const result = await pool.query(query);
  return result.rows;
};

// Update user
const updateUser = async (userId, name, email, role) => {
  const query = `
    UPDATE users
    SET name = $1, email = $2, role = $3
    WHERE user_id = $4
    RETURNING user_id, name, email, role
  `;
  const values = [name, email, role, userId];
  const result = await pool.query(query, values);
  return result.rows[0];
};

// Delete user
const deleteUser = async (userId) => {
  const query = 'DELETE FROM users WHERE user_id = $1 RETURNING user_id';
  const result = await pool.query(query, [userId]);
  return result.rows[0];
};

module.exports = {
  createUser,
  getUserByEmail,
  getUserById,
  getAllUsers,
  updateUser,
  deleteUser,
};
