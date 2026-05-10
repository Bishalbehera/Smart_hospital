const mongoose = require('mongoose');

const billSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  appointment: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' },
  amount: { type: Number, required: true },
  description: { type: String, required: true },
  status: { type: String, enum: ['Pending', 'Paid', 'InsuranceClaimed'], default: 'Pending' },
  insuranceProvider: { type: String },
  insurancePolicyNumber: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Bill', billSchema);
