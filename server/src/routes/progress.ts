import { Router } from 'express';
import * as progressController from '../controllers/progressController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

router.get('/', authenticateToken, progressController.getProgress);
router.post('/', authenticateToken, progressController.updateProgress);

export default router;
