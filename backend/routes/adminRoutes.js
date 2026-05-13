const express = require('express');
const router = express.Router();
const { getAllUsers, banUser, adminDeleteItem, getReports, resolveReport, getAdminStats } = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');

router.use(protect, adminOnly);

router.get('/users', getAllUsers);
router.get('/stats', getAdminStats);
router.get('/reports', getReports);
router.put('/ban/:id', banUser);
router.delete('/item/:id', adminDeleteItem);
router.put('/report/:id', resolveReport);

module.exports = router;
