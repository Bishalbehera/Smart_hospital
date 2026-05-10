const Bed = require('../models/Bed');
const Bill = require('../models/Bill');

// --- BEDS ---

// @desc    Get all beds
// @route   GET /api/facility/beds
// @access  Private
const getBeds = async (req, res) => {
  try {
    const beds = await Bed.find({}).populate('patient', 'name');
    res.json(beds);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update bed status
// @route   PUT /api/facility/beds/:id
// @access  Private/Admin
const updateBedStatus = async (req, res) => {
  const { status, patientId } = req.body;
  try {
    const bed = await Bed.findById(req.params.id);
    if (!bed) return res.status(404).json({ message: 'Bed not found' });

    bed.status = status;
    if (patientId) bed.patient = patientId;
    if (status === 'Available') bed.patient = null;

    const updatedBed = await bed.save();
    res.json(updatedBed);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- BILLING ---

// @desc    Get bills (Admin sees all, Patient sees own)
// @route   GET /api/facility/bills
// @access  Private
const getBills = async (req, res) => {
  try {
    if (req.user.role === 'admin') {
      const bills = await Bill.find({}).populate('patient', 'name email');
      res.json(bills);
    } else {
      const bills = await Bill.find({ patient: req.user._id });
      res.json(bills);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a bill
// @route   POST /api/facility/bills
// @access  Private/Admin
const createBill = async (req, res) => {
  const { patientId, appointmentId, amount, description, status, insuranceProvider, insurancePolicyNumber } = req.body;

  try {
    const bill = await Bill.create({
      patient: patientId,
      appointment: appointmentId || null,
      amount,
      description,
      status: status || 'Pending',
      insuranceProvider,
      insurancePolicyNumber
    });
    res.status(201).json(bill);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getBeds, updateBedStatus, getBills, createBill };
