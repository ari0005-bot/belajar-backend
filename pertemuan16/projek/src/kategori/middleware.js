const {resGagal} = require("../helpers/payload.js");

const validateCreateKategori = (req, res, next) => {
    const {nama_kategori} = req.body;
    
    if (!nama_kategori) {
        return resGagal(res, 400, "error", "nama_kategori wajib diisi");
    }
    
    if (typeof nama_kategori !== 'string') {
        return resGagal(res, 400, "error", "nama_kategori harus berupa string");
    }
    
    if (nama_kategori.trim().length === 0) {
        return resGagal(res, 400, "error", "nama_kategori tidak boleh kosong");
    }
    
    if (nama_kategori.length > 50) {
        return resGagal(res, 400, "error", "nama_kategori maksimal 50 karakter");
    }
    
    next();
};

const validateUpdateKategori = (req, res, next) => {
    const {nama_kategori} = req.body;
    
    if (nama_kategori && typeof nama_kategori !== 'string') {
        return resGagal(res, 400, "error", "nama_kategori harus berupa string");
    }
    
    if (nama_kategori && nama_kategori.trim().length === 0) {
        return resGagal(res, 400, "error", "nama_kategori tidak boleh kosong");
    }
    
    if (nama_kategori && nama_kategori.length > 50) {
        return resGagal(res, 400, "error", "nama_kategori maksimal 50 karakter");
    }
    
    next();
};

const validateId = (req, res, next) => {
    const id = req.params.id;
    
    if (!id) {
        return resGagal(res, 400, "error", "ID wajib diisi");
    }
    
    if (isNaN(id)) {
        return resGagal(res, 400, "error", "ID harus berupa angka");
    }
    
    next();
};

module.exports = {
    validateCreateKategori,
    validateUpdateKategori,
    validateId
};