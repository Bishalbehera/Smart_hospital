const Medicine = require('../models/Medicine');

// @desc    Get all medicines
// @route   GET /api/medicines
// @access  Private
const getMedicines = async (req, res) => {
  try {
    const medicines = await Medicine.find({});
    res.json(medicines);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add new medicine
// @route   POST /api/medicines
// @access  Private (Admin, Pharmacist)
const addMedicine = async (req, res) => {
  const { name, category, stock, unit, price, expiryDate, minStockLevel } = req.body;

  try {
    const medicine = await Medicine.create({
      name,
      category,
      stock,
      unit,
      price,
      expiryDate,
      minStockLevel
    });
    res.status(201).json(medicine);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update medicine stock
// @route   PUT /api/medicines/:id/stock
// @access  Private (Pharmacist)
const updateStock = async (req, res) => {
  const { quantity, action } = req.body; // action: 'add' or 'subtract'

  try {
    const medicine = await Medicine.findById(req.params.id);

    if (medicine) {
      if (action === 'add') {
        medicine.stock += Number(quantity);
      } else if (action === 'subtract') {
        if (medicine.stock < quantity) {
          return res.status(400).json({ message: 'Insufficient stock' });
        }
        medicine.stock -= Number(quantity);
      }
      
      const updatedMedicine = await medicine.save();
      res.json(updatedMedicine);
    } else {
      res.status(404).json({ message: 'Medicine not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getMedicines, addMedicine, updateStock };
