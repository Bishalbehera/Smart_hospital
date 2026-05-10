const Bill = require('../models/Bill');
const Appointment = require('../models/Appointment');

// @desc    Generate a bill for a patient
// @route   POST /api/bills
// @access  Private (Admin, Receptionist)
const generateBill = async (req, res) => {
  const { patientId, appointmentId, amount, items, insuranceCovered } = req.body;

  try {
    const tax = amount * 0.18; // 18% GST
    const totalAmount = amount + tax - (insuranceCovered || 0);

    const bill = await Bill.create({
      patient: patientId,
      appointment: appointmentId,
      amount,
      tax,
      insuranceCovered: insuranceCovered || 0,
      totalAmount,
      items, // array of { description, cost }
      status: 'Pending'
    });

    res.status(201).json(bill);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all bills or patient's bills
// @route   GET /api/bills
// @access  Private
const getBills = async (req, res) => {
  try {
    let bills;
    if (req.user.role === 'patient') {
      bills = await Bill.find({ patient: req.user._id }).populate('appointment');
    } else {
      bills = await Bill.find({}).populate('patient', 'name').populate('appointment');
    }
    res.json(bills);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update bill payment status
// @route   PUT /api/bills/:id/pay
// @access  Private (Patient)
const payBill = async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.id);
    if (bill) {
      bill.status = 'Paid';
      bill.paidAt = Date.now();
      const updatedBill = await bill.save();
      res.json(updatedBill);
    } else {
      res.status(404).json({ message: 'Bill not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { generateBill, getBills, payBill };
