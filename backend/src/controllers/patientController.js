import bcrypt from 'bcryptjs';
import Patient from '../models/Patient.js';
import { generateToken } from '../middleware/auth.js';

const sanitize = (p) => ({
  id: p._id,
  name: p.name,
  email: p.email,
  phone: p.phone,
  age: p.age,
  gender: p.gender,
});

export const registerPatient = async (req, res) => {
  try {
    const { name, email, phone, password, age, gender } = req.body;
    if (!name || !email || !phone || !password || !age) {
      return res.status(400).json({ message: 'All fields are required.' });
    }
    const existing = await Patient.findOne({ email: email.toLowerCase() });
    if (existing) return res.status(409).json({ message: 'An account with this email already exists.' });

    const hashed = await bcrypt.hash(password, 10);
    const patient = await Patient.create({ name, email, phone, password: hashed, age, gender });

    const token = generateToken(patient._id, 'patient');
    res.status(201).json({ token, user: sanitize(patient) });
  } catch (err) {
    res.status(500).json({ message: 'Server error during registration.', error: err.message });
  }
};

export const loginPatient = async (req, res) => {
  try {
    const { email, password } = req.body;
    const patient = await Patient.findOne({ email: email?.toLowerCase() });
    if (!patient) return res.status(401).json({ message: 'Invalid email or password.' });

    const match = await bcrypt.compare(password, patient.password);
    if (!match) return res.status(401).json({ message: 'Invalid email or password.' });

    const token = generateToken(patient._id, 'patient');
    res.json({ token, user: sanitize(patient) });
  } catch (err) {
    res.status(500).json({ message: 'Server error during login.', error: err.message });
  }
};

export const getPatientProfile = async (req, res) => {
  try {
    const patient = await Patient.findById(req.user.id).select('-password');
    if (!patient) return res.status(404).json({ message: 'Patient not found.' });
    res.json(patient);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

export const updatePatientProfile = async (req, res) => {
  try {
    const updates = (({ name, phone, age, gender, address, medicalHistory }) => ({
      name, phone, age, gender, address, medicalHistory,
    }))(req.body);

    const patient = await Patient.findByIdAndUpdate(req.user.id, updates, { new: true }).select('-password');
    res.json(patient);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};
