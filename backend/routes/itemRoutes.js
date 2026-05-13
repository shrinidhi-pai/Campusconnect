const express = require('express');
const router = express.Router();
const { createItem, getItems, getItemById, updateItem, deleteItem, getMyItems, resolveItem, getStats, getSimilarItems } = require('../controllers/itemController');
const { protect } = require('../middleware/authMiddleware');
const { uploadItemImage } = require('../middleware/uploadMiddleware');

router.get('/', getItems);
router.get('/my', protect, getMyItems);
router.get('/stats', protect, getStats);
router.post('/create', protect, uploadItemImage.single('image'), createItem);
router.get('/:id', getItemById);
router.get('/:id/similar', getSimilarItems);
router.put('/:id', protect, uploadItemImage.single('image'), updateItem);
router.delete('/:id', protect, deleteItem);
router.put('/:id/resolve', protect, resolveItem);

module.exports = router;
