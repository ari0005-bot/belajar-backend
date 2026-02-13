import express from 'express';
import { 
  gedungAll, 
  gedungByCollumn, 
  gedungByHarga, 
  tambahGedungController, 
  hapusGedungController, 
  updateGedungController 
} from '../controller/gedungControll.js';
import { authMiddleware, validateGedung } from '../middleware/validasi.js';

const router = express.Router();

router.get('/gedung', gedungAll);
router.get('/gedung/search', gedungByCollumn);
router.get('/gedung/harga', gedungByHarga);
router.post('/gedung', authMiddleware, validateGedung, tambahGedungController);
router.put('/gedung/:id', authMiddleware, validateGedung, updateGedungController);
router.delete('/gedung/:id', authMiddleware, hapusGedungController);

export default router;
