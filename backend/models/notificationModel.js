// models/notificationModel.js - Notification model for CRUD operations
const pool = require('../config/db');

// Create a new notification
const createNotification = async (message, type, userId) => {
  const query = `
    INSERT INTO notifications (message, type, user_id)
    VALUES ($1, $2, $3)
    RETURNING id, message, type, user_id, created_at
  `;
  const values = [message, type, userId];
  const result = await pool.query(query, values);
  return result.rows[0];
};

// Get notification by ID
const getNotificationById = async (id) => {
  const query = `
    SELECT n.*, u.name as user_name
    FROM notifications n
    JOIN users u ON n.user_id = u.user_id
    WHERE n.id = $1
  `;
  const result = await pool.query(query, [id]);
  return result.rows[0];
};

// Get all notifications
const getAllNotifications = async () => {
  const query = `
    SELECT n.*, u.name as user_name
    FROM notifications n
    JOIN users u ON n.user_id = u.user_id
    ORDER BY n.created_at DESC
  `;
  const result = await pool.query(query);
  return result.rows;
};

// Get notifications by user
const getNotificationsByUser = async (userId) => {
  const query = `
    SELECT n.*, u.name as user_name
    FROM notifications n
    JOIN users u ON n.user_id = u.user_id
    WHERE n.user_id = $1
    ORDER BY n.created_at DESC
  `;
  const result = await pool.query(query, [userId]);
  return result.rows;
};

// Get notifications by type
const getNotificationsByType = async (type) => {
  const query = `
    SELECT n.*, u.name as user_name
    FROM notifications n
    JOIN users u ON n.user_id = u.user_id
    WHERE n.type = $1
    ORDER BY n.created_at DESC
  `;
  const result = await pool.query(query, [type]);
  return result.rows;
};

// Update notification (mark as read, etc.)
const updateNotification = async (id, message, type) => {
  const query = `
    UPDATE notifications
    SET message = $1, type = $2
    WHERE id = $3
    RETURNING id, message, type, user_id, created_at
  `;
  const values = [message, type, id];
  const result = await pool.query(query, values);
  return result.rows[0];
};

// Delete notification
const deleteNotification = async (id) => {
  const query = 'DELETE FROM notifications WHERE id = $1 RETURNING id';
  const result = await pool.query(query, [id]);
  return result.rows[0];
};

module.exports = {
  createNotification,
  getNotificationById,
  getAllNotifications,
  getNotificationsByUser,
  getNotificationsByType,
  updateNotification,
  deleteNotification,
};
