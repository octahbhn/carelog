import { Router } from 'express';
import {
  getLogbookBulanan,
  getLogbookTahunan,
} from '../controllers/logbookController.js';
import { verifyToken } from '../middleware/verifyToken.js';

const router = Router();

router.use(verifyToken);

router.get('/', getLogbookBulanan);
router.get('/tahunan', getLogbookTahunan);

export default router;
