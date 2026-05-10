const Appointment = require('../models/Appointment');
const User = require('../models/User');
const { sendEmail, sendSMS } = require('../utils/notificationUtils');

// @desc    Book a new appointment (Smart Scheduling)
// @route   POST /api/appointments
// @access  Private
const bookAppointment = async (req, res) => {
  const { doctorId, date, timeSlot, reason, symptoms } = req.body;

  try {
    // 1. Check if doctor exists
    const doctor = await User.findById(doctorId);
    if (!doctor || doctor.role !== 'doctor') {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    // 2. Smart Scheduling: Check if doctor is already booked for this date & timeSlot
    const existingAppointment = await Appointment.findOne({
      doctor: doctorId,
      date: new Date(date),
      timeSlot: timeSlot,
      status: { $ne: 'Cancelled' }
    });

    if (existingAppointment) {
      return res.status(400).json({ 
        message: 'This time slot is already booked for the selected doctor. Please choose another time.' 
      });
    }

    // 3. Create appointment
    const appointment = await Appointment.create({
      patient: req.user._id,
      doctor: doctorId,
      date: new Date(date),
      timeSlot,
      reason,
      symptoms
    });

    // 4. Send Notifications (Async)
    try {
      const patient = req.user;
      const message = `Dear ${patient.name}, your appointment with Dr. ${doctor.name} is confirmed for ${new Date(date).toDateString()} at ${timeSlot}.`;
      
      if (patient.email) {
        sendEmail({ email: patient.email, subject: 'Appointment Confirmed', message });
      }
      if (patient.phone) {
        sendSMS({ phone: patient.phone, message });
      }
    } catch (err) {
      console.error('Notification Error:', err.message);
    }

    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get appointments for the logged in user (Patient or Doctor)
// @route   GET /api/appointments
// @access  Private
const getAppointments = async (req, res) => {
  try {
    let appointments;
    if (req.user.role === 'doctor') {
      appointments = await Appointment.find({ doctor: req.user._id })
        .populate('patient', 'name email phone age gender')
        .sort({ date: 1 });
    } else if (req.user.role === 'patient') {
      appointments = await Appointment.find({ patient: req.user._id })
        .populate('doctor', 'name specialization')
        .sort({ date: 1 });
    } else {
      // Admin sees all
      appointments = await Appointment.find({})
        .populate('patient', 'name')
        .populate('doctor', 'name')
        .sort({ date: 1 });
    }
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update appointment status
// @route   PUT /api/appointments/:id/status
// @access  Private (Doctor or Admin)
const updateAppointmentStatus = async (req, res) => {
  const { status, notes } = req.body;

  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Allow only doctor or admin to update status, or patient to cancel
    if (
      req.user.role === 'admin' || 
      (req.user.role === 'doctor' && appointment.doctor.toString() === req.user._id.toString()) ||
      (req.user.role === 'patient' && status === 'Cancelled' && appointment.patient.toString() === req.user._id.toString())
    ) {
      appointment.status = status;
      if (notes) appointment.notes = notes;
      
      const updatedAppointment = await appointment.save();
      res.json(updatedAppointment);
    } else {
      res.status(401).json({ message: 'Not authorized to update this appointment' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { bookAppointment, getAppointments, updateAppointmentStatus };
