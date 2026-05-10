const Bed = require('../models/Bed');

// @desc    Get all beds
// @route   GET /api/beds
// @access  Private (Admin, Doctor, Nurse)
const getBeds = async (req, res) => {
  try {
    const beds = await Bed.find({}).populate('patient', 'name');
    res.json(beds);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add a new bed
// @route   POST /api/beds
// @access  Private (Admin)
const addBed = async (req, res) => {
  try {
    const { bedNumber, type } = req.body;
    
    const bedExists = await Bed.findOne({ bedNumber });
    if (bedExists) {
      return res.status(400).json({ message: 'Bed number already exists' });
    }

    const bed = await Bed.create({ bedNumber, type });
    res.status(201).json(bed);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update bed status
// @route   PUT /api/beds/:id
// @access  Private (Admin, Nurse)
const updateBedStatus = async (req, res) => {
  try {
    const { status, patientId } = req.body;
    const bed = await Bed.findById(req.params.id);

    if (bed) {
      bed.status = status;
      if (status === 'Available') {
        bed.patient = null;
      } else if (patientId) {
        bed.patient = patientId;
      }
      
      const updatedBed = await bed.save();
      res.json(updatedBed);
    } else {
      res.status(404).json({ message: 'Bed not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getBeds, addBed, updateBedStatus };
