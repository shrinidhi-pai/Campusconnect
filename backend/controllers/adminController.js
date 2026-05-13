const User = require('../models/User');
const Item = require('../models/Item');
const ClaimRequest = require('../models/ClaimRequest');
const Report = require('../models/Report');

const getAllUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;
    const total = await User.countDocuments();
    const users = await User.find().select('-password').sort({ createdAt: -1 }).skip(skip).limit(limit);
    res.json({ users, page, pages: Math.ceil(total / limit), total });
  } catch (error) { res.status(500).json({ message: error.message }); }
};

const banUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (user.role === 'admin') return res.status(400).json({ message: 'Cannot ban an admin' });
    user.isBanned = !user.isBanned;
    await user.save();
    res.json({ message: user.isBanned ? 'User banned successfully' : 'User unbanned successfully', user });
  } catch (error) { res.status(500).json({ message: error.message }); }
};

const adminDeleteItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    await Item.findByIdAndDelete(req.params.id);
    res.json({ message: 'Item deleted by admin' });
  } catch (error) { res.status(500).json({ message: error.message }); }
};

const getReports = async (req, res) => {
  try {
    const reports = await Report.find().populate('item', 'itemName image status').populate('reportedBy', 'name email avatar').sort({ createdAt: -1 });
    res.json(reports);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

const resolveReport = async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);
    if (!report) return res.status(404).json({ message: 'Report not found' });
    report.status = req.body.status || 'resolved';
    await report.save();
    res.json({ message: 'Report updated', report });
  } catch (error) { res.status(500).json({ message: error.message }); }
};

const getAdminStats = async (req, res) => {
  try {
    const [totalUsers, totalItems, totalLost, totalFound, resolved, pendingClaims, totalReports] = await Promise.all([
      User.countDocuments(),
      Item.countDocuments(),
      Item.countDocuments({ status: 'lost' }),
      Item.countDocuments({ status: 'found' }),
      Item.countDocuments({ claimStatus: 'claimed' }),
      ClaimRequest.countDocuments({ status: 'pending' }),
      Report.countDocuments({ status: 'pending' }),
    ]);
    res.json({ totalUsers, totalItems, totalLost, totalFound, resolved, pendingClaims, totalReports });
  } catch (error) { res.status(500).json({ message: error.message }); }
};

module.exports = { getAllUsers, banUser, adminDeleteItem, getReports, resolveReport, getAdminStats };
