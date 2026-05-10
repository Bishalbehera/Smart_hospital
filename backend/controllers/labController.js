const LabTest = require('../models/LabTest');
const User = require('../models/User');

// @desc    Request a lab test
// @route   POST /api/lab/request
// @access  Private (Doctor)
const requestLabTest = async (req, res) => {
  const { patientId, testName, description } = req.body;

  try {
    const labTest = await LabTest.create({
      patient: patientId,
      doctor: req.user._id,
      testName,
      description
    });
    res.status(201).json(labTest);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all lab tests
// @route   GET /api/lab
// @access  Private (Admin, Lab Tech, Doctor)
const getLabTests = async (req, res) => {
  try {
    let query = {};
    if (req.user.role === 'patient') {
      query.patient = req.user._id;
    } else if (req.user.role === 'doctor') {
      query.doctor = req.user._id;
    }

    const tests = await LabTest.find(query)
      .populate('patient', 'name email')
      .populate('doctor', 'name specialization')
      .sort('-createdAt');
    res.json(tests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update lab test result
// @route   PUT /api/lab/:id/result
// @access  Private (Lab Tech)
const updateLabResult = async (req, res) => {
  const { result, abnormalValue, notes } = req.body;

  try {
    const test = await LabTest.findById(req.params.id);

    if (test) {
      test.result = result;
      test.abnormalValue = abnormalValue;
      test.notes = notes;
      test.status = 'Completed';
      test.labTechnician = req.user._id;

      const updatedTest = await test.save();
      res.json(updatedTest);
    } else {
      res.status(404).json({ message: 'Test not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { requestLabTest, getLabTests, updateLabResult };
