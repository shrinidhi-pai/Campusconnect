const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema(
  {
    itemName: {
      type: String,
      required: [true, 'Item name is required'],
      trim: true,
      maxlength: [100, 'Item name cannot exceed 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: [
        'Electronics',
        'ID Cards',
        'Wallets',
        'Bags',
        'Books',
        'Keys',
        'Accessories',
        'Documents',
        'Other',
      ],
    },
    status: {
      type: String,
      required: [true, 'Status is required'],
      enum: ['lost', 'found'],
    },
    date: {
      type: Date,
      required: [true, 'Date is required'],
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    image: {
      type: String,
      default: '',
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    department: {
      type: String,
      trim: true,
      default: '',
    },
    claimStatus: {
      type: String,
      enum: ['unclaimed', 'pending', 'claimed'],
      default: 'unclaimed',
    },
    resolvedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for efficient querying
itemSchema.index({ status: 1 });
itemSchema.index({ category: 1 });
itemSchema.index({ uploadedBy: 1 });
itemSchema.index({ createdAt: -1 });
itemSchema.index({ itemName: 'text', description: 'text', location: 'text' });

module.exports = mongoose.model('Item', itemSchema);
