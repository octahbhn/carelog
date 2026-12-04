import { Router } from 'express';
import {
  createPemeriksaan,
  updatePemeriksaan,
} from '../controllers/pemeriksaanController.js';
import { verifyToken } from '../middleware/verifyToken.js';

const router = Router();

router.use(verifyToken);

router.post('/', createPemeriksaan);
router.put('/:id', updatePemeriksaan);

export default router;
