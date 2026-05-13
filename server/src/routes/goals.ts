import { Router } from 'express';
import * as goalsController from '../controllers/goalsController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

router.get('/today', authenticateToken, goalsController.getTodayGoals);

export default router;
