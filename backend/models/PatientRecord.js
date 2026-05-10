const mongoose = require('mongoose');

const patientRecordSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  medicalHistory: [{
    condition: String,
    diagnosedDate: Date,
    status: { type: String, enum: ['Active', 'Resolved', 'Managing'] },
  }],
  allergies: [{
    allergen: String,
    severity: { type: String, enum: ['Mild', 'Moderate', 'Severe'] },
    reaction: String,
  }],
  surgeries: [{
    procedure: String,
    date: Date,
    hospital: String,
  }],
  currentMedications: [{
    medicationName: String,
    dosage: String,
    frequency: String,
  }],
  vitals: [{
    date: { type: Date, default: Date.now },
    bloodPressure: String,
    heartRate: Number,
    temperature: Number,
    weight: Number,
    height: Number,
  }],
}, { timestamps: true });

module.exports = mongoose.model('PatientRecord', patientRecordSchema);
