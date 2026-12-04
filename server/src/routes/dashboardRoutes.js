import { Router } from 'express';
import { getRingkasan } from '../controllers/dashboardController.js';
import { verifyToken } from '../middleware/verifyToken.js';

const router = Router();

router.use(verifyToken);

router.get('/ringkasan', getRingkasan);

export default router;
