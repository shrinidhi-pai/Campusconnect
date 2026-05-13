const mongoose = require('mongoose');

const claimRequestSchema = new mongoose.Schema(
  {
    item: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Item',
      required: true,
    },
    requestedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    proofDescription: {
      type: String,
      required: [true, 'Proof description is required'],
      trim: true,
      maxlength: [500, 'Proof description cannot exceed 500 characters'],
    },
    proofImage: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate claims
claimRequestSchema.index({ item: 1, requestedBy: 1 }, { unique: true });

module.exports = mongoose.model('ClaimRequest', claimRequestSchema);
