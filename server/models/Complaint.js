const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
  raisedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  againstEntityType: {
    type: String,
    enum: ['provider', 'user'],
    required: true
  },
  againstEntityId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },
  message: {
    type: String,
    required: [true, 'Complaint message is required'],
    maxlength: 1000
  },
  status: {
    type: String,
    enum: ['open', 'in-review', 'resolved'],
    default: 'open'
  }
}, { timestamps: true });

module.exports = mongoose.model('Complaint', complaintSchema);
