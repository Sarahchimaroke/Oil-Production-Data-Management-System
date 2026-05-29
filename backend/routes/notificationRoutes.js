// routes/notificationRoutes.js - Notification routes
const express = require('express');
const router = express.Router();
const notificationController = require('../controllers/notificationController');
const authMiddleware = require('../middleware/authMiddleware');

// All routes require authentication
router.use(authMiddleware);

// Routes
router.get('/', notificationController.getNotifications);
router.get('/user/:userId', notificationController.getNotificationsByUser);
router.get('/type', notificationController.getNotificationsByType);
router.get('/:id', notificationController.getNotification);
router.post('/', notificationController.createNotificationValidation, notificationController.createNotification);
router.put('/:id', notificationController.updateNotificationValidation, notificationController.updateNotification);
router.delete('/:id', notificationController.deleteNotification);

module.exports = router;
