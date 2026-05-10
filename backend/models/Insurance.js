const mongoose = require('mongoose');

const insuranceSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  providerName: {
    type: String,
    required: true
  },
  policyNumber: {
    type: String,
    required: true
  },
  planType: {
    type: String
  },
  coverageAmount: {
    type: Number,
    required: true
  },
  expiryDate: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['Active', 'Expired', 'Pending Verification'],
    default: 'Pending Verification'
  }
}, { timestamps: true });

module.exports = mongoose.model('Insurance', insuranceSchema);
