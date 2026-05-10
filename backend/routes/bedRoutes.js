const express = require('express');
const { getBeds, addBed, updateBedStatus } = require('../controllers/bedController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/')
  .get(protect, authorizeRoles('super_admin', 'hospital_admin', 'doctor', 'nurse'), getBeds)
  .post(protect, authorizeRoles('super_admin', 'hospital_admin'), addBed);

router.route('/:id')
  .put(protect, authorizeRoles('super_admin', 'hospital_admin', 'nurse'), updateBedStatus);

module.exports = router;
