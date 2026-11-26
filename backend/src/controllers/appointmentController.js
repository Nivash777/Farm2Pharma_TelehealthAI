import Appointment from '../models/Appointment.js';

export const createAppointment = async (req, res) => {
  try {
    const { doctor, date, time, mode, symptoms, aiAssessment, imageUrl } = req.body;
    const appointment = await Appointment.create({
      patient: req.user.id,
      doctor,
      date,
      time,
      mode,
      symptoms,
      aiAssessment,
      imageUrl,
    });
    res.status(201).json(appointment);
  } catch (err) {
    res.status(500).json({ message: 'Server error creating appointment.', error: err.message });
  }
};

export const getPatientAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ patient: req.user.id })
      .populate('doctor', 'name specialty rating')
      .sort({ createdAt: -1 });
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

export const getDoctorAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ doctor: req.user.id })
      .populate('patient', 'name age gender')
      .sort({ createdAt: -1 });
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

export const updateAppointmentStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const appointment = await Appointment.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!appointment) return res.status(404).json({ message: 'Appointment not found.' });
    res.json(appointment);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};
