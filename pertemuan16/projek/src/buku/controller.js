// import
const {
  tampilBuku,
  tambahBuku,
  cariBuku,
  ubahBuku,
  hapusBuku: hapusBukuServis
} = require("./servis.js");

const {resSukses, resGagal} = require("../helpers/payload.js");

// lanjut fungsi 
const getBuku = async (req, res) => {
    try {
        const data = await tampilBuku();
        return resSukses(res, 200, "success", "Data buku", data)
    } catch (error) {
        return resGagal(res, 500, "error", error.message);
    };
};

const getById = async (req, res) => {
    try {
        const id = req.params.id;
        const data = await cariBuku(id);
        return resSukses(res, 200, "success", "byId", data)
    } catch (error) {
        return resGagal(res, 500, "error", error.message)
    }
};

const createBuku = async (req, res) => {
    try {
        const {judul, jml_halaman, ringkasan, harga, kategoriId, penulisId} = req.body;
        const body = {judul, jml_halaman, ringkasan, harga, kategoriId, penulisId};
        const data = await tambahBuku(body);
        return resSukses(res, 200, "success", "Data ditambahkan", data)
    } catch (error) {
        return resGagal(res, 500, "error", error.message)
    }
};

const updateBuku = async (req, res) => {
    try {
        const id = req.params.id;
        const {judul, jml_halaman, ringkasan, harga, kategoriId, penulisId} = req.body;
        const body = {judul, jml_halaman, ringkasan, harga, kategoriId, penulisId};
        const data = await ubahBuku(id, body);
        return resSukses(res, 200, "success", "Data diubah", data)
    } catch (error) {
        return resGagal(res, 500, "error", error.message)
    }
};

const hapusBuku = async (req, res) => {
    try {
        const id = req.params.id;
        const data = await hapusBukuServis(id);
        return resSukses(res, 200, "success", "Data dihapus", data);
    } catch (error) {
        return resGagal(res, 500, "error", error.message);
    }
};

module.exports = {
    getBuku, getById, createBuku, updateBuku, hapusBuku
}