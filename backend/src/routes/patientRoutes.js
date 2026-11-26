import express from 'express';
import { registerPatient, loginPatient, getPatientProfile, updatePatientProfile } from '../controllers/patientController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/register', registerPatient);
router.post('/login', loginPatient);
router.get('/me', protect('patient'), getPatientProfile);
router.put('/me', protect('patient'), updatePatientProfile);

export default router;
