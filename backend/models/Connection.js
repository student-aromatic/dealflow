const mongoose = require('mongoose');

const ConnectionSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    fromCompanyId: { type: String, required: true, index: true },
    fromCompanyName: { type: String, required: true },
    fromLocation: { type: String, default: '' },
    toCompanyId: { type: String, required: true, index: true },
    toCompanyName: { type: String, required: true },
    toLocation: { type: String, default: '' },
    matchType: { type: String, enum: ['need', 'capacity'], default: 'need' },
    matchScore: { type: Number, default: 0 },
    matchReason: { type: String, required: true },
    matchedItem: { type: String, default: '' },
    passedConstraints: [{ type: String }],
    message: { type: String, required: true },
    status: {
      type: String,
      enum: ['Requested', 'In Discussion', 'Closed'],
      default: 'Requested'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.models.Connection || mongoose.model('Connection', ConnectionSchema);
