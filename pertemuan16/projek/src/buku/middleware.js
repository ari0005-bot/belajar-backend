const {resGagal} = require("../helpers/payload.js");

const validateCreateBuku = (req, res, next) => {
    const {judul, jml_halaman, ringkasan, harga, kategoriId, penulisId} = req.body;
    
    if (!judul) {
        return resGagal(res, 400, "error", "judul wajib diisi");
    }
    
    if (typeof judul !== 'string') {
        return resGagal(res, 400, "error", "judul harus berupa string");
    }
    
    if (judul.trim().length === 0) {
        return resGagal(res, 400, "error", "judul tidak boleh kosong");
    }
    
    if (judul.length > 100) {
        return resGagal(res, 400, "error", "judul maksimal 100 karakter");
    }
    
    if (!jml_halaman) {
        return resGagal(res, 400, "error", "jml_halaman wajib diisi");
    }
    
    if (isNaN(jml_halaman)) {
        return resGagal(res, 400, "error", "jml_halaman harus berupa angka");
    }
    
    if (jml_halaman <= 0) {
        return resGagal(res, 400, "error", "jml_halaman harus lebih dari 0");
    }
    
    if (!ringkasan) {
        return resGagal(res, 400, "error", "ringkasan wajib diisi");
    }
    
    if (typeof ringkasan !== 'string') {
        return resGagal(res, 400, "error", "ringkasan harus berupa string");
    }
    
    if (ringkasan.trim().length === 0) {
        return resGagal(res, 400, "error", "ringkasan tidak boleh kosong");
    }
    
    if (!harga) {
        return resGagal(res, 400, "error", "harga wajib diisi");
    }
    
    if (isNaN(harga)) {
        return resGagal(res, 400, "error", "harga harus berupa angka");
    }
    
    if (harga <= 0) {
        return resGagal(res, 400, "error", "harga harus lebih dari 0");
    }
    
    if (!kategoriId) {
        return resGagal(res, 400, "error", "kategoriId wajib diisi");
    }
    
    if (isNaN(kategoriId)) {
        return resGagal(res, 400, "error", "kategoriId harus berupa angka");
    }
    
    if (kategoriId <= 0) {
        return resGagal(res, 400, "error", "kategoriId harus lebih dari 0");
    }
    
    if (!penulisId) {
        return resGagal(res, 400, "error", "penulisId wajib diisi");
    }
    
    if (isNaN(penulisId)) {
        return resGagal(res, 400, "error", "penulisId harus berupa angka");
    }
    
    if (penulisId <= 0) {
        return resGagal(res, 400, "error", "penulisId harus lebih dari 0");
    }
    
    next();
};

const validateUpdateBuku = (req, res, next) => {
    const {judul, jml_halaman, ringkasan, harga, kategoriId, penulisId} = req.body;
    
    if (judul && typeof judul !== 'string') {
        return resGagal(res, 400, "error", "judul harus berupa string");
    }
    
    if (judul && judul.trim().length === 0) {
        return resGagal(res, 400, "error", "judul tidak boleh kosong");
    }
    
    if (judul && judul.length > 100) {
        return resGagal(res, 400, "error", "judul maksimal 100 karakter");
    }
    
    if (jml_halaman && isNaN(jml_halaman)) {
        return resGagal(res, 400, "error", "jml_halaman harus berupa angka");
    }
    
    if (jml_halaman && jml_halaman <= 0) {
        return resGagal(res, 400, "error", "jml_halaman harus lebih dari 0");
    }
    
    if (ringkasan && typeof ringkasan !== 'string') {
        return resGagal(res, 400, "error", "ringkasan harus berupa string");
    }
    
    if (ringkasan && ringkasan.trim().length === 0) {
        return resGagal(res, 400, "error", "ringkasan tidak boleh kosong");
    }
    
    if (harga && isNaN(harga)) {
        return resGagal(res, 400, "error", "harga harus berupa angka");
    }
    
    if (harga && harga <= 0) {
        return resGagal(res, 400, "error", "harga harus lebih dari 0");
    }
    
    if (kategoriId && isNaN(kategoriId)) {
        return resGagal(res, 400, "error", "kategoriId harus berupa angka");
    }
    
    if (kategoriId && kategoriId <= 0) {
        return resGagal(res, 400, "error", "kategoriId harus lebih dari 0");
    }
    
    if (penulisId && isNaN(penulisId)) {
        return resGagal(res, 400, "error", "penulisId harus berupa angka");
    }
    
    if (penulisId && penulisId <= 0) {
        return resGagal(res, 400, "error", "penulisId harus lebih dari 0");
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
    validateCreateBuku,
    validateUpdateBuku,
    validateId
};