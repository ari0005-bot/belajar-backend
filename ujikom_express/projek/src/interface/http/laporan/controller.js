const {tampilLaporan, tambahLaporan, cariLaporan, updateLaporan, deleteLaporan} = require("./service.js");

const {resSukses, resGagal} = require("../../../shared/helpers/payload.js");

 const getLaporan = async (req, res) => {
        try {
            const data = await tampilLaporan();
            return resSukses(res, 200, "success", "Data Laporan", data);
        } catch (error) {
            return resGagal(res, 500, "error", error.message);
        };
    };

const createLaporan = async (req, res) => {
    try {
        const {nama_pelapor, kelas, deskripsi, teknisiId} = req.body;
        
        // Validasi file upload
        if (!req.file) {
            return resGagal(res, 400, "error", "Harap upload file gambar untuk foto kerusakan");
        }
        
        const foto_kerusakan = `/uploads/${req.file.filename}`;
        const body = {nama_pelapor, kelas, deskripsi, foto_kerusakan, teknisiId};
        const data = await tambahLaporan(body);
        return resSukses(res, 200, "success", "Data berhasil ditambahkan", data);
    } catch (error) {
        if (error.message.includes('Hanya file gambar yang diizinkan')) {
            return resGagal(res, 400, "error", "Hanya file gambar (JPG, PNG, GIF) yang diizinkan untuk upload");
        }
        if (error.message.includes('File too large')) {
            return resGagal(res, 400, "error", "Ukuran file terlalu besar. Maksimal 5MB");
        }
        return resGagal(res, 500, "error", error.message);
    }
};

const getById = async (req, res) => {
    try {
        const id = req.params.id;
        const data = await cariLaporan(id);
        return resSukses(res, 200, "success", "Data Laporan ID", data);
    } catch (error) {
         return resGagal(res, 500, "error", error.message)
    }
};

const updateData = async (req, res) => {
    try {
        const id = req.params.id;
        const body = req.body;
        
        if (req.file) {
            body.foto_kerusakan = `/uploads/${req.file.filename}`;
        }
        
        const data = await updateLaporan(id, body);
        return resSukses(res, 200, "success", "Data berhasil diupdate", data);
    } catch (error) {
        if (error.message.includes('Hanya file gambar yang diizinkan')) {
            return resGagal(res, 400, "error", "Hanya file gambar (JPG, PNG, GIF) yang diizinkan untuk upload");
        }
        if (error.message.includes('File too large')) {
            return resGagal(res, 400, "error", "Ukuran file terlalu besar. Maksimal 5MB");
        }
        return resGagal(res, 500, "error", error.message);
    }
};

const deleteData = async (req, res) => {
    try {
        const id = req.params.id;
        const data = await deleteLaporan(id);
        return resSukses(res, 200, "success", "Data berhasil dihapus", data);
    } catch (error) {
        return resGagal(res, 500, "error", error.message);
    }
}

module.exports = {
    getLaporan,
    createLaporan,
    getById,
    updateData,
    deleteData
}