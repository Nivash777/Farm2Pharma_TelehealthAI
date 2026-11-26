import express from 'express';
import { analyzeSymptoms, analyzeImage } from '../controllers/aiController.js';

const router = express.Router();

router.post('/analyze-symptoms', analyzeSymptoms);
router.post('/analyze-image', analyzeImage);

export default router;
