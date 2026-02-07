const express = require('express');
const router = express.Router();
const notificationController = require('../controllers/notification.controller');

// Route untuk mengirim notifikasi (generic)
router.post('/send', notificationController.sendNotification.bind(notificationController));

// Route untuk mengirim text message
router.post('/send-text', notificationController.sendTextNotification.bind(notificationController));

// Route untuk mengirim media message
router.post('/send-media', notificationController.sendMediaNotification.bind(notificationController));

module.exports = router;
