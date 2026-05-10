const Insurance = require('../models/Insurance');
const Claim = require('../models/Claim');

// @desc    Link insurance to patient
// @route   POST /api/insurance
// @access  Private (Patient, Receptionist)
const linkInsurance = async (req, res) => {
  const { providerName, policyNumber, coverageAmount, expiryDate } = req.body;

  try {
    const insurance = await Insurance.create({
      patient: req.user._id,
      providerName,
      policyNumber,
      coverageAmount,
      expiryDate
    });
    res.status(201).json(insurance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Submit an insurance claim
// @route   POST /api/insurance/claims
// @access  Private
const submitClaim = async (req, res) => {
  const { insuranceId, billId, claimAmount } = req.body;

  try {
    const claim = await Claim.create({
      insurance: insuranceId,
      patient: req.user._id,
      bill: billId,
      claimAmount
    });
    res.status(201).json(claim);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get patient insurance info
// @route   GET /api/insurance/my
// @access  Private (Patient)
const getMyInsurance = async (req, res) => {
  try {
    const insurance = await Insurance.find({ patient: req.user._id });
    const claims = await Claim.find({ patient: req.user._id }).populate('bill');
    res.json({ insurance, claims });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { linkInsurance, submitClaim, getMyInsurance };
