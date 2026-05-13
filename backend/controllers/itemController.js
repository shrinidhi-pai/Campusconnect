const Item = require('../models/Item');
const { validateRequired } = require('../utils/validators');

// @desc    Create a new item
// @route   POST /api/items/create
// @access  Private
const createItem = async (req, res) => {
  try {
    const { itemName, description, category, status, date, location, department } = req.body;

    const missing = validateRequired({ itemName, description, category, status, date, location });
    if (missing.length > 0) {
      return res.status(400).json({ message: `Missing required fields: ${missing.join(', ')}` });
    }

    let image = '';
    if (req.file) {
      const itemType = status === 'found' ? 'found-items' : 'lost-items';
      image = `/uploads/${itemType}/${req.file.filename}`;
    }

    const item = await Item.create({
      itemName,
      description,
      category,
      status,
      date,
      location,
      image,
      uploadedBy: req.user._id,
      department: department || req.user.department || '',
    });

    const populatedItem = await Item.findById(item._id).populate('uploadedBy', 'name email avatar department');

    res.status(201).json(populatedItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all items with search, filter, pagination
// @route   GET /api/items
// @access  Public
const getItems = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const skip = (page - 1) * limit;

    // Build query
    const query = {};

    // Status filter (lost/found)
    if (req.query.status && ['lost', 'found'].includes(req.query.status)) {
      query.status = req.query.status;
    }

    // Category filter
    if (req.query.category) {
      query.category = req.query.category;
    }

    // Department filter
    if (req.query.department) {
      query.department = { $regex: req.query.department, $options: 'i' };
    }

    // Location filter
    if (req.query.location) {
      query.location = { $regex: req.query.location, $options: 'i' };
    }

    // Search by keyword
    if (req.query.search) {
      query.$or = [
        { itemName: { $regex: req.query.search, $options: 'i' } },
        { description: { $regex: req.query.search, $options: 'i' } },
        { location: { $regex: req.query.search, $options: 'i' } },
      ];
    }

    // Date filter
    if (req.query.dateFrom || req.query.dateTo) {
      query.date = {};
      if (req.query.dateFrom) query.date.$gte = new Date(req.query.dateFrom);
      if (req.query.dateTo) query.date.$lte = new Date(req.query.dateTo);
    }

    // Claim status filter
    if (req.query.claimStatus) {
      query.claimStatus = req.query.claimStatus;
    }

    // Sort
    let sort = { createdAt: -1 };
    if (req.query.sort === 'oldest') sort = { createdAt: 1 };
    if (req.query.sort === 'name') sort = { itemName: 1 };

    const total = await Item.countDocuments(query);
    const items = await Item.find(query)
      .populate('uploadedBy', 'name email avatar department')
      .sort(sort)
      .skip(skip)
      .limit(limit);

    res.json({
      items,
      page,
      pages: Math.ceil(total / limit),
      total,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single item by ID
// @route   GET /api/items/:id
// @access  Public
const getItemById = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id)
      .populate('uploadedBy', 'name email avatar department contact');

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    res.json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update item
// @route   PUT /api/items/:id
// @access  Private (owner only)
const updateItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    if (item.uploadedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this item' });
    }

    const { itemName, description, category, status, date, location, department } = req.body;

    item.itemName = itemName || item.itemName;
    item.description = description || item.description;
    item.category = category || item.category;
    item.status = status || item.status;
    item.date = date || item.date;
    item.location = location || item.location;
    item.department = department || item.department;

    if (req.file) {
      const itemType = item.status === 'found' ? 'found-items' : 'lost-items';
      item.image = `/uploads/${itemType}/${req.file.filename}`;
    }

    const updatedItem = await item.save();
    const populatedItem = await Item.findById(updatedItem._id)
      .populate('uploadedBy', 'name email avatar department');

    res.json(populatedItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete item
// @route   DELETE /api/items/:id
// @access  Private (owner or admin)
const deleteItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    if (item.uploadedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this item' });
    }

    await Item.findByIdAndDelete(req.params.id);
    res.json({ message: 'Item deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get current user's items
// @route   GET /api/items/my
// @access  Private
const getMyItems = async (req, res) => {
  try {
    const items = await Item.find({ uploadedBy: req.user._id })
      .populate('uploadedBy', 'name email avatar department')
      .sort({ createdAt: -1 });

    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Resolve an item
// @route   PUT /api/items/:id/resolve
// @access  Private (owner only)
const resolveItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    if (item.uploadedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    item.claimStatus = 'claimed';
    item.resolvedAt = new Date();
    await item.save();

    res.json({ message: 'Item marked as resolved', item });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get item stats
// @route   GET /api/items/stats
// @access  Private
const getStats = async (req, res) => {
  try {
    const userId = req.user._id;

    const [totalItems, lostItems, foundItems, claimedItems] = await Promise.all([
      Item.countDocuments({ uploadedBy: userId }),
      Item.countDocuments({ uploadedBy: userId, status: 'lost' }),
      Item.countDocuments({ uploadedBy: userId, status: 'found' }),
      Item.countDocuments({ uploadedBy: userId, claimStatus: 'claimed' }),
    ]);

    // Global stats
    const [globalTotal, globalLost, globalFound, globalResolved] = await Promise.all([
      Item.countDocuments(),
      Item.countDocuments({ status: 'lost' }),
      Item.countDocuments({ status: 'found' }),
      Item.countDocuments({ claimStatus: 'claimed' }),
    ]);

    res.json({
      user: { totalItems, lostItems, foundItems, claimedItems },
      global: { totalItems: globalTotal, lostItems: globalLost, foundItems: globalFound, resolvedItems: globalResolved },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get similar items
// @route   GET /api/items/:id/similar
// @access  Public
const getSimilarItems = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    const similarItems = await Item.find({
      _id: { $ne: item._id },
      category: item.category,
    })
      .populate('uploadedBy', 'name email avatar')
      .sort({ createdAt: -1 })
      .limit(4);

    res.json(similarItems);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createItem,
  getItems,
  getItemById,
  updateItem,
  deleteItem,
  getMyItems,
  resolveItem,
  getStats,
  getSimilarItems,
};
