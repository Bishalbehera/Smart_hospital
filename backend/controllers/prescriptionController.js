const Prescription = require('../models/Prescription');

// @desc    Issue a new prescription
// @route   POST /api/prescriptions
// @access  Private (Doctor)
const issuePrescription = async (req, res) => {
  try {
    const { patientId, appointmentId, medications, notes } = req.body;

    const prescription = await Prescription.create({
      doctor: req.user._id,
      patient: patientId,
      appointment: appointmentId,
      medications,
      notes
    });

    res.status(201).json(prescription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get prescriptions for a patient
// @route   GET /api/prescriptions/patient/:patientId
// @access  Private (Patient, Doctor, Admin)
const getPatientPrescriptions = async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ patient: req.params.patientId })
      .populate('doctor', 'name specialization')
      .sort({ dateIssued: -1 });
    
    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { issuePrescription, getPatientPrescriptions };
