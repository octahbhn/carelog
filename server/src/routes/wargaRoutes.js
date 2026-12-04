import { Router } from 'express';
import {
  createWarga,
  getWargaById,
  listWarga,
} from '../controllers/wargaController.js';
import { listPemeriksaanByWarga } from '../controllers/pemeriksaanController.js';
import { verifyToken } from '../middleware/verifyToken.js';

const router = Router();

router.use(verifyToken);

router.get('/', listWarga);
router.get('/:id', getWargaById);
router.post('/', createWarga);
router.get('/:id/pemeriksaan', listPemeriksaanByWarga);

export default router;
