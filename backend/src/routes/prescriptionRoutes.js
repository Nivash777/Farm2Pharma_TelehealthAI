import express from 'express';
import {
  createPrescription, getPatientPrescriptions, getPrescriptionById, getDoctorPrescriptions,
} from '../controllers/prescriptionController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect('doctor'), createPrescription);
router.get('/patient', protect('patient'), getPatientPrescriptions);
router.get('/doctor', protect('doctor'), getDoctorPrescriptions);
router.get('/:id', protect(), getPrescriptionById);

export default router;
