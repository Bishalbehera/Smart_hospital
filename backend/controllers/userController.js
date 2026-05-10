const User = require('../models/User');

// @desc    Get all doctors
// @route   GET /api/users/doctors
// @access  Private
const getDoctors = async (req, res) => {
  try {
    const doctors = await User.find({ role: 'doctor', isApproved: true }).select('-password');
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add a new doctor (Admin only)
// @route   POST /api/users/doctors
// @access  Private/Admin
const addDoctor = async (req, res) => {
  const { name, email, password, specialization, experience, consultationFee } = req.body;

  try {
    const doctorExists = await User.findOne({ email });

    if (doctorExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const doctor = await User.create({
      name,
      email,
      password,
      role: 'doctor',
      specialization,
      experience,
      consultationFee
    });

    res.status(201).json({
      _id: doctor._id,
      name: doctor.name,
      email: doctor.email,
      role: doctor.role,
      specialization: doctor.specialization
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all patients
// @route   GET /api/users/patients
// @access  Private (Doctor/Admin)
const getPatients = async (req, res) => {
  try {
    const patients = await User.find({ role: 'patient' }).select('-password');
    res.json(patients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get ALL doctors (including pending)
// @route   GET /api/users/doctors/all
// @access  Private/Admin
const getAllDoctors = async (req, res) => {
  try {
    const doctors = await User.find({ role: 'doctor' }).select('-password');
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Approve a doctor
// @route   PUT /api/users/doctors/:id/approve
// @access  Private/Admin
const approveDoctor = async (req, res) => {
  try {
    const doctor = await User.findById(req.params.id);
    if (doctor && doctor.role === 'doctor') {
      doctor.isApproved = true;
      const updatedDoctor = await doctor.save();
      res.json(updatedDoctor);
    } else {
      res.status(404).json({ message: 'Doctor not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getDoctors, addDoctor, getPatients, getAllDoctors, approveDoctor };
