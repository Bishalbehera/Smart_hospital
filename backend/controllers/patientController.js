const PatientRecord = require('../models/PatientRecord');

// @desc    Get patient EMR by User ID
// @route   GET /api/patients/:userId
// @access  Private (Patient, Doctor, Admin)
const getPatientRecord = async (req, res) => {
  try {
    const record = await PatientRecord.findOne({ user: req.params.userId }).populate('user', 'name email age gender bloodGroup');
    if (record) {
      res.json(record);
    } else {
      res.status(404).json({ message: 'Patient record not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create or update patient EMR
// @route   POST /api/patients/:userId
// @access  Private (Doctor, Admin)
const updatePatientRecord = async (req, res) => {
  try {
    let record = await PatientRecord.findOne({ user: req.params.userId });

    if (record) {
      // Update existing record
      record.medicalHistory = req.body.medicalHistory || record.medicalHistory;
      record.allergies = req.body.allergies || record.allergies;
      record.surgeries = req.body.surgeries || record.surgeries;
      record.currentMedications = req.body.currentMedications || record.currentMedications;
      
      if (req.body.vitals) {
        record.vitals.push(req.body.vitals);
      }

      const updatedRecord = await record.save();
      res.json(updatedRecord);
    } else {
      // Create new record
      record = await PatientRecord.create({
        user: req.params.userId,
        ...req.body
      });
      res.status(201).json(record);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getPatientRecord, updatePatientRecord };
