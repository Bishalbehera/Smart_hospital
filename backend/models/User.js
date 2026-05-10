const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['super_admin', 'hospital_admin', 'doctor', 'nurse', 'receptionist', 'patient', 'lab_tech', 'pharmacist'], default: 'patient' },
  // Doctor specific fields
  isApproved: { type: Boolean, default: false },
  specialization: { type: String },
  experience: { type: Number },
  consultationFee: { type: Number },
  availability: [{
    day: String,
    startTime: String,
    endTime: String
  }],
  // Patient specific fields
  age: { type: Number },
  gender: { type: String, enum: ['Male', 'Female', 'Other'] },
  bloodGroup: { type: String },
  address: { type: String },
  phone: { type: String },
  // 2FA
  otp: { type: String },
  otpExpiry: { type: Date },
  is2FAEnabled: { type: Boolean, default: false }
}, { timestamps: true });

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password
userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
