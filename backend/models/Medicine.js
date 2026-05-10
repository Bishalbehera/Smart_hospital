const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  manufacturer: {
    type: String
  },
  category: {
    type: String, // e.g., Antibiotic, Analgesic
    required: true
  },
  stock: {
    type: Number,
    required: true,
    default: 0
  },
  unit: {
    type: String, // e.g., Tablet, Syrup bottle, Injection
    default: 'Tablet'
  },
  price: {
    type: Number,
    required: true
  },
  expiryDate: {
    type: Date,
    required: true
  },
  minStockLevel: {
    type: Number,
    default: 10 // Threshold for low stock alerts
  }
}, { timestamps: true });

module.exports = mongoose.model('Medicine', medicineSchema);
