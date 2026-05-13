const express = require('express');
const router = express.Router();
const { submitClaim, getUserClaims, getItemClaims, approveClaim, rejectClaim, getIncomingClaims } = require('../controllers/claimController');
const { protect } = require('../middleware/authMiddleware');
const { uploadClaimProof } = require('../middleware/uploadMiddleware');

router.post('/request/:id', protect, uploadClaimProof.single('proofImage'), submitClaim);
router.get('/user', protect, getUserClaims);
router.get('/incoming', protect, getIncomingClaims);
router.get('/item/:id', protect, getItemClaims);
router.put('/approve/:id', protect, approveClaim);
router.put('/reject/:id', protect, rejectClaim);

module.exports = router;
