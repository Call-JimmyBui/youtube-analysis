import { Router } from 'express';
import * as analysisController from '../controllers/analysis.controller';

const router = Router();

router.get('/', (req, res) => res.send('API is running!'));
router.post('/analyze', analysisController.analyzeUrl);
router.get('/result/:id', analysisController.getResultById);

export default router;