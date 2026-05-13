const Notification = require('../models/Notification');
const Report = require('../models/Report');
const Item = require('../models/Item');

const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ user: req.user._id }).populate('relatedItem', 'itemName image').sort({ createdAt: -1 }).limit(50);
    const unreadCount = await Notification.countDocuments({ user: req.user._id, readStatus: false });
    res.json({ notifications, unreadCount });
  } catch (error) { res.status(500).json({ message: error.message }); }
};

const markNotificationRead = async (req, res) => {
  try {
    if (req.params.id === 'all') {
      await Notification.updateMany({ user: req.user._id }, { readStatus: true });
      return res.json({ message: 'All notifications marked as read' });
    }
    const notification = await Notification.findById(req.params.id);
    if (!notification) return res.status(404).json({ message: 'Notification not found' });
    if (notification.user.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Not authorized' });
    notification.readStatus = true;
    await notification.save();
    res.json({ message: 'Notification marked as read' });
  } catch (error) { res.status(500).json({ message: error.message }); }
};

const reportItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    const { reason } = req.body;
    if (!reason) return res.status(400).json({ message: 'Report reason is required' });
    const existingReport = await Report.findOne({ item: req.params.id, reportedBy: req.user._id });
    if (existingReport) return res.status(400).json({ message: 'You have already reported this item' });
    const report = await Report.create({ item: req.params.id, reportedBy: req.user._id, reason });
    res.status(201).json({ message: 'Report submitted successfully', report });
  } catch (error) { res.status(500).json({ message: error.message }); }
};

module.exports = { getNotifications, markNotificationRead, reportItem };
