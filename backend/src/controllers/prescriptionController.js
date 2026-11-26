import Prescription from '../models/Prescription.js';
import Appointment from '../models/Appointment.js';

export const createPrescription = async (req, res) => {
  try {
    const { appointment, patient, diagnosis, medicines, advice, followUpDate } = req.body;

    const prescription = await Prescription.create({
      appointment,
      patient,
      doctor: req.user.id,
      diagnosis,
      medicines,
      advice,
      followUpDate,
    });

    if (appointment) {
      await Appointment.findByIdAndUpdate(appointment, { status: 'Completed' });
    }

    res.status(201).json(prescription);
  } catch (err) {
    res.status(500).json({ message: 'Server error creating prescription.', error: err.message });
  }
};

export const getPatientPrescriptions = async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ patient: req.user.id })
      .populate('doctor', 'name specialty')
      .sort({ createdAt: -1 });
    res.json(prescriptions);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

export const getPrescriptionById = async (req, res) => {
  try {
    const prescription = await Prescription.findById(req.params.id)
      .populate('doctor', 'name specialty')
      .populate('patient', 'name age gender');
    if (!prescription) return res.status(404).json({ message: 'Prescription not found.' });
    res.json(prescription);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

export const getDoctorPrescriptions = async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ doctor: req.user.id })
      .populate('patient', 'name age gender')
      .sort({ createdAt: -1 });
    res.json(prescriptions);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};
