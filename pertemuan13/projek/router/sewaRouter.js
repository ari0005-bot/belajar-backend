import express from 'express';
import {
  sewaAll,
  sewaById,
  tambahSewaController,
  hapusSewaController,
  updateSewaController,
  sewaByGedung
} from '../controller/sewaControll.js';
import { authMiddleware, validateSewa } from '../middleware/validasi.js';

const router = express.Router();

router.get('/sewa', sewaAll);
router.get('/sewa/:id', sewaById);
router.get('/sewa/gedung/:gedung_id', sewaByGedung);
router.post('/sewa', authMiddleware, validateSewa, tambahSewaController);
router.put('/sewa/:id', authMiddleware, validateSewa, updateSewaController);
router.delete('/sewa/:id', authMiddleware, hapusSewaController);

export default router;
