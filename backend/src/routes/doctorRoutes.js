import express from 'express';
import { registerDoctor, loginDoctor, listDoctors, getDoctorProfile } from '../controllers/doctorController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/register', registerDoctor);
router.post('/login', loginDoctor);
router.get('/', listDoctors);
router.get('/me', protect('doctor'), getDoctorProfile);

export default router;
