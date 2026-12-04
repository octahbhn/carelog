import { Router } from 'express';
import { login, logout, me, refresh } from '../controllers/authController.js';
import { verifyToken } from '../middleware/verifyToken.js';

const router = Router();

router.post('/login', login);
router.post('/me', verifyToken, me);
router.post('/refresh', refresh);
router.post('/logout', logout);

export default router;
