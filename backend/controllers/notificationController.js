// controllers/notificationController.js - Notification controller
const { body, validationResult } = require('express-validator');
const notificationModel = require('../models/notificationModel');

// Get all notifications
const getNotifications = async (req, res) => {
  try {
    const notifications = await notificationModel.getAllNotifications();
    res.json(notifications);
  } catch (error) {
    console.error('Error getting notifications:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get notification by ID
const getNotification = async (req, res) => {
  try {
    const { id } = req.params;
    const notification = await notificationModel.getNotificationById(id);
    if (!notification) {
      return res.status(404).json({ message: 'Notification not found' });
    }
    res.json(notification);
  } catch (error) {
    console.error('Error getting notification:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get notifications by user
const getNotificationsByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const notifications = await notificationModel.getNotificationsByUser(userId);
    res.json(notifications);
  } catch (error) {
    console.error('Error getting notifications by user:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get notifications by type
const getNotificationsByType = async (req, res) => {
  try {
    const { type } = req.query;
    if (!type) {
      return res.status(400).json({ message: 'Type parameter is required' });
    }
    const notifications = await notificationModel.getNotificationsByType(type);
    res.json(notifications);
  } catch (error) {
    console.error('Error getting notifications by type:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create a new notification
const createNotification = async (req, res) => {
  try {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { message, type, userId } = req.body;
    const newNotification = await notificationModel.createNotification(message, type, userId);
    res.status(201).json(newNotification);
  } catch (error) {
    console.error('Error creating notification:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update notification
const updateNotification = async (req, res) => {
  try {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const { message, type } = req.body;
    const updatedNotification = await notificationModel.updateNotification(id, message, type);
    if (!updatedNotification) {
      return res.status(404).json({ message: 'Notification not found' });
    }
    res.json(updatedNotification);
  } catch (error) {
    console.error('Error updating notification:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete notification
const deleteNotification = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedNotification = await notificationModel.deleteNotification(id);
    if (!deletedNotification) {
      return res.status(404).json({ message: 'Notification not found' });
    }
    res.json({ message: 'Notification deleted successfully' });
  } catch (error) {
    console.error('Error deleting notification:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Validation rules
const createNotificationValidation = [
  body('message').notEmpty().withMessage('Message is required'),
  body('type').isIn(['info', 'warning', 'alert']).withMessage('Valid type is required'),
  body('userId').isInt().withMessage('Valid user ID is required'),
];

const updateNotificationValidation = [
  body('message').notEmpty().withMessage('Message is required'),
  body('type').isIn(['info', 'warning', 'alert']).withMessage('Valid type is required'),
];

module.exports = {
  getNotifications,
  getNotification,
  getNotificationsByUser,
  getNotificationsByType,
  createNotification,
  updateNotification,
  deleteNotification,
  createNotificationValidation,
  updateNotificationValidation,
};
