import express from 'express';
import {
  createAppointment, getPatientAppointments, getDoctorAppointments, updateAppointmentStatus,
} from '../controllers/appointmentController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect('patient'), createAppointment);
router.get('/patient', protect('patient'), getPatientAppointments);
router.get('/doctor', protect('doctor'), getDoctorAppointments);
router.put('/:id/status', protect('doctor'), updateAppointmentStatus);

export default router;
