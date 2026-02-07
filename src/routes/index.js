const express = require('express');
const router = express.Router();
const notificationRoutes = require('./notification.routes');

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Service is running',
    timestamp: new Date().toISOString()
  });
});

// Mount notification routes
router.use('/notification', notificationRoutes);

module.exports = router;
