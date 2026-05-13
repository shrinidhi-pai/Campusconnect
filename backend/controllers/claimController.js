const ClaimRequest = require('../models/ClaimRequest');
const Item = require('../models/Item');
const Notification = require('../models/Notification');

const submitClaim = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    if (item.uploadedBy.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'You cannot claim your own item' });
    }
    const existingClaim = await ClaimRequest.findOne({ item: req.params.id, requestedBy: req.user._id });
    if (existingClaim) return res.status(400).json({ message: 'You have already submitted a claim for this item' });

    const { proofDescription } = req.body;
    if (!proofDescription) return res.status(400).json({ message: 'Proof description is required' });

    let proofImage = '';
    if (req.file) proofImage = `/uploads/claims/${req.file.filename}`;

    const claim = await ClaimRequest.create({ item: req.params.id, requestedBy: req.user._id, proofDescription, proofImage });
    item.claimStatus = 'pending';
    await item.save();

    await Notification.create({ user: item.uploadedBy, message: `${req.user.name} has submitted a claim request for your item "${item.itemName}"`, type: 'claim', relatedItem: item._id });

    const populatedClaim = await ClaimRequest.findById(claim._id).populate('item', 'itemName image status').populate('requestedBy', 'name email avatar');
    res.status(201).json(populatedClaim);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

const getUserClaims = async (req, res) => {
  try {
    const claims = await ClaimRequest.find({ requestedBy: req.user._id }).populate('item', 'itemName image status claimStatus location').populate('requestedBy', 'name email avatar').sort({ createdAt: -1 });
    res.json(claims);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

const getItemClaims = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    if (item.uploadedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    const claims = await ClaimRequest.find({ item: req.params.id }).populate('requestedBy', 'name email avatar department contact').sort({ createdAt: -1 });
    res.json(claims);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

const approveClaim = async (req, res) => {
  try {
    const claim = await ClaimRequest.findById(req.params.id).populate('item');
    if (!claim) return res.status(404).json({ message: 'Claim request not found' });
    const item = await Item.findById(claim.item._id);
    if (item.uploadedBy.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Not authorized' });

    claim.status = 'approved';
    await claim.save();
    item.claimStatus = 'claimed';
    item.resolvedAt = new Date();
    await item.save();

    await ClaimRequest.updateMany({ item: item._id, _id: { $ne: claim._id }, status: 'pending' }, { status: 'rejected' });
    await Notification.create({ user: claim.requestedBy, message: `Your claim request for "${item.itemName}" has been approved!`, type: 'approval', relatedItem: item._id });
    res.json({ message: 'Claim approved successfully', claim });
  } catch (error) { res.status(500).json({ message: error.message }); }
};

const rejectClaim = async (req, res) => {
  try {
    const claim = await ClaimRequest.findById(req.params.id).populate('item');
    if (!claim) return res.status(404).json({ message: 'Claim request not found' });
    const item = await Item.findById(claim.item._id);
    if (item.uploadedBy.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Not authorized' });

    claim.status = 'rejected';
    await claim.save();
    const pendingClaims = await ClaimRequest.countDocuments({ item: item._id, status: 'pending' });
    if (pendingClaims === 0) { item.claimStatus = 'unclaimed'; await item.save(); }

    await Notification.create({ user: claim.requestedBy, message: `Your claim request for "${item.itemName}" has been rejected.`, type: 'rejection', relatedItem: item._id });
    res.json({ message: 'Claim rejected', claim });
  } catch (error) { res.status(500).json({ message: error.message }); }
};

const getIncomingClaims = async (req, res) => {
  try {
    const userItems = await Item.find({ uploadedBy: req.user._id }).select('_id');
    const itemIds = userItems.map((i) => i._id);
    const claims = await ClaimRequest.find({ item: { $in: itemIds } }).populate('item', 'itemName image status claimStatus location').populate('requestedBy', 'name email avatar department contact').sort({ createdAt: -1 });
    res.json(claims);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

module.exports = { submitClaim, getUserClaims, getItemClaims, approveClaim, rejectClaim, getIncomingClaims };
