// import
const {
  tampilKategori,
  tambahKAtegori,
  cariKategori,
  ubahKategori,
  hapusKategori: hapusKategoriServis
} = require("./servis.js");


    const {resSukses, resGagal} = require("../helpers/payload.js");

    // lanjut fungsi 
    const getKategori = async (req, res) => {
        try {
            const data = await tampilKategori();
            return resSukses(res, 200, "succes", "Data kategori", data)
        } catch (error) {
            return resGagal(res, 500, "error", error.message);
        };
    };

    const getById = async (req, res) => {
        try {
            const id = req.params.id;
            const data = await cariKategori(id);
            return resSukses(res, 200, "succes", "byId", data)
        } catch (error) {
            return resGagal(res, 500, "error", error.message)
        }
    };

    const createKategori = async (req, res) => {
        try {
            const {nama_kategori} = req.body;
            const body = {nama_kategori};
            const data = await tambahKAtegori(body);
            return resSukses(res, 200, "succes", "Data ditambahkan", data)
        } catch (error) {
            return resGagal(res, 500, "error", error.message)
        }
    };

   const hapusKategori = async (req, res) => {
  try {
    const id = req.params.id;
    const data = await hapusKategoriServis(id);
    return resSukses(res, 200, "success", "Data dihapus", data);
  } catch (error) {
    return resGagal(res, 500, "error", error.message);
  }
};



    const updateKategori = async (req, res) => {
        try {
            const id = req.params.id;
            const {nama_kategori} = req.body;
            const body = {nama_kategori};
            const data = await ubahKategori(id, body);
            return resSukses(res, 200, "succes", "Data dihapus", data)
        } catch (error) {
            return resGagal(res, 500, "error", error.message)
            
        }
    };

    module.exports = {
        getKategori, getById, createKategori, updateKategori, hapusKategori
    }