import bcrypt from 'bcryptjs';
import Doctor from '../models/Doctor.js';
import { generateToken } from '../middleware/auth.js';

const sanitize = (d) => ({
  id: d._id,
  name: d.name,
  email: d.email,
  phone: d.phone,
  specialty: d.specialty,
  experience: d.experience,
  fee: d.fee,
  rating: d.rating,
});

export const registerDoctor = async (req, res) => {
  try {
    const { name, email, phone, password, specialty, experience, fee, bio } = req.body;
    if (!name || !email || !phone || !password || !specialty) {
      return res.status(400).json({ message: 'All required fields must be provided.' });
    }
    const existing = await Doctor.findOne({ email: email.toLowerCase() });
    if (existing) return res.status(409).json({ message: 'An account with this email already exists.' });

    const hashed = await bcrypt.hash(password, 10);
    const doctor = await Doctor.create({ name, email, phone, password: hashed, specialty, experience, fee, bio });

    const token = generateToken(doctor._id, 'doctor');
    res.status(201).json({ token, user: sanitize(doctor) });
  } catch (err) {
    res.status(500).json({ message: 'Server error during registration.', error: err.message });
  }
};

export const loginDoctor = async (req, res) => {
  try {
    const { email, password } = req.body;
    const doctor = await Doctor.findOne({ email: email?.toLowerCase() });
    if (!doctor) return res.status(401).json({ message: 'Invalid email or password.' });

    const match = await bcrypt.compare(password, doctor.password);
    if (!match) return res.status(401).json({ message: 'Invalid email or password.' });

    const token = generateToken(doctor._id, 'doctor');
    res.json({ token, user: sanitize(doctor) });
  } catch (err) {
    res.status(500).json({ message: 'Server error during login.', error: err.message });
  }
};

export const listDoctors = async (req, res) => {
  try {
    const { specialty, search } = req.query;
    const filter = {};
    if (specialty && specialty !== 'All') filter.specialty = specialty;
    if (search) filter.name = { $regex: search, $options: 'i' };

    const doctors = await Doctor.find(filter).select('-password');
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

export const getDoctorProfile = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.user.id).select('-password');
    if (!doctor) return res.status(404).json({ message: 'Doctor not found.' });
    res.json(doctor);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};
