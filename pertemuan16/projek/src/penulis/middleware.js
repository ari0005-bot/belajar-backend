const {resGagal} = require("../helpers/payload.js");

const validateCreatePenulis = (req, res, next) => {
    const {nama_penulis, alamat} = req.body;
    
    if (!nama_penulis) {
        return resGagal(res, 400, "error", "nama_penulis wajib diisi");
    }
    
    if (typeof nama_penulis !== 'string') {
        return resGagal(res, 400, "error", "nama_penulis harus berupa string");
    }
    
    if (nama_penulis.trim().length === 0) {
        return resGagal(res, 400, "error", "nama_penulis tidak boleh kosong");
    }
    
    if (nama_penulis.length > 50) {
        return resGagal(res, 400, "error", "nama_penulis maksimal 50 karakter");
    }
    
    if (!alamat) {
        return resGagal(res, 400, "error", "alamat wajib diisi");
    }
    
    if (typeof alamat !== 'string') {
        return resGagal(res, 400, "error", "alamat harus berupa string");
    }
    
    if (alamat.trim().length === 0) {
        return resGagal(res, 400, "error", "alamat tidak boleh kosong");
    }
    
    next();
};

const validateUpdatePenulis = (req, res, next) => {
    const {nama_penulis, alamat} = req.body;
    
    if (nama_penulis && typeof nama_penulis !== 'string') {
        return resGagal(res, 400, "error", "nama_penulis harus berupa string");
    }
    
    if (nama_penulis && nama_penulis.trim().length === 0) {
        return resGagal(res, 400, "error", "nama_penulis tidak boleh kosong");
    }
    
    if (nama_penulis && nama_penulis.length > 50) {
        return resGagal(res, 400, "error", "nama_penulis maksimal 50 karakter");
    }
    
    if (alamat && typeof alamat !== 'string') {
        return resGagal(res, 400, "error", "alamat harus berupa string");
    }
    
    if (alamat && alamat.trim().length === 0) {
        return resGagal(res, 400, "error", "alamat tidak boleh kosong");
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
    validateCreatePenulis,
    validateUpdatePenulis,
    validateId
};