const express = require('express');
const router = express.Router();
const { getAll, byId, create, update, remove } = require('./controller');
const { 
    validasiJurusan, 
    cekJurusanExist, 
    cekNamaJurusanUnique,
    logActivity 
} = require('./middleware');

router.get('/jurusan', logActivity, getAll);
router.get('/jurusan/:id', logActivity, cekJurusanExist, byId);
router.post('/jurusan', logActivity, validasiJurusan, cekNamaJurusanUnique, create);
router.put('/jurusan/:id', logActivity, cekJurusanExist, validasiJurusan, cekNamaJurusanUnique, update);
router.delete('/jurusan/:id', logActivity, cekJurusanExist, remove);

module.exports = router;