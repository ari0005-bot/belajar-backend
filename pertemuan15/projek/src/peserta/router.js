const express = require('express');
const router = express.Router();
const { getAll, byId, create, update, remove } = require('./controller');
const { 
    cekPesertaExist, 
    cekEmailUnique, 
    validasiStatusPeserta, 
    validasiJurusanId,
    logActivity 
} = require('./middleware');

const validasiPeserta = (req, res, next) => {
    const { nama_peserta, email, status, jurusanId } = req.body;
    
    if (!nama_peserta) {
        return res.status(400).json({ 
            error: 'nama_peserta wajib diisi' 
        });
    }
    
    if (typeof nama_peserta !== 'string') {
        return res.status(400).json({ 
            error: 'nama_peserta harus berupa string' 
        });
    }
    
    if (nama_peserta.trim().length === 0) {
        return res.status(400).json({ 
            error: 'nama_peserta tidak boleh kosong' 
        });
    }
    
    if (!email) {
        return res.status(400).json({ 
            error: 'email wajib diisi' 
        });
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ 
            error: 'format email tidak valid' 
        });
    }
    
    if (jurusanId && isNaN(jurusanId)) {
        return res.status(400).json({ 
            error: 'jurusanId harus berupa angka' 
        });
    }
    
    next();
};

router.get('/peserta', logActivity, getAll);
router.get('/peserta/:id', logActivity, cekPesertaExist, byId);
router.post('/peserta', logActivity, validasiPeserta, cekEmailUnique, validasiJurusanId, create);
router.put('/peserta/:id', logActivity, cekPesertaExist, validasiPeserta, cekEmailUnique, validasiJurusanId, validasiStatusPeserta, update);
router.delete('/peserta/:id', logActivity, cekPesertaExist, remove);

module.exports = router;