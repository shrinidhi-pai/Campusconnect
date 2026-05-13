const express = require('express');
const router = express.Router();
const { getNotifications, markNotificationRead, reportItem } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.get('/notifications', protect, getNotifications);
router.put('/notifications/:id', protect, markNotificationRead);
router.post('/report/:id', protect, reportItem);

module.exports = router;
