const express = require('express');
const { bookAppointment, getAppointments, updateAppointmentStatus } = require('../controllers/appointmentController');
const { protect } = require('../middleware/authMiddleware');
const auditLogger = require('../middleware/auditMiddleware');
const router = express.Router();

router.route('/')
  .post(protect, auditLogger('Book Appointment', 'Appointments'), bookAppointment)
  .get(protect, getAppointments);

router.route('/:id/status')
  .put(protect, auditLogger('Update Appointment Status', 'Appointments'), updateAppointmentStatus);

module.exports = router;
