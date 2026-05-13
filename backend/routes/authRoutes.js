const express = require('express');
const router = express.Router();
const { register, login, getProfile, updateProfile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const { uploadAvatar } = require('../middleware/uploadMiddleware');

router.post('/register', uploadAvatar.single('avatar'), register);
router.post('/login', login);
router.get('/profile', protect, getProfile);
router.put('/update', protect, uploadAvatar.single('avatar'), updateProfile);

module.exports = router;
