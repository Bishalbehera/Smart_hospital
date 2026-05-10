const BloodBank = require('../models/BloodBank');

// @desc    Get blood bank status
// @route   GET /api/bloodbank
// @access  Public
const getBloodStatus = async (req, res) => {
  try {
    const status = await BloodBank.find({});
    res.json(status);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update blood units
// @route   PUT /api/bloodbank/update
// @access  Private (Admin, Nurse)
const updateBloodUnits = async (req, res) => {
  const { bloodGroup, units, action } = req.body;

  try {
    let blood = await BloodBank.findOne({ bloodGroup });

    if (!blood) {
      blood = new BloodBank({ bloodGroup, unitsAvailable: 0 });
    }

    if (action === 'add') {
      blood.unitsAvailable += Number(units);
    } else if (action === 'subtract') {
      if (blood.unitsAvailable < units) {
        return res.status(400).json({ message: 'Insufficient blood units' });
      }
      blood.unitsAvailable -= Number(units);
    }
    
    blood.lastUpdated = Date.now();
    await blood.save();
    res.json(blood);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getBloodStatus, updateBloodUnits };
