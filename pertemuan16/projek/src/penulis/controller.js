const {
    resSukses, resGagal
} = require("../helpers/payload.js");
const {
    tampilPenulis, 
    tambahPenulis, 
    cariPenulis, 
    ubahPenulis, 
    hapusPenulis
} = require("./servis.js");

const getPenulis = async (req, res) => {
    try {
        const data = await tampilPenulis();
        return resSukses(res, 200, "success", "Data penulis", data);
    } catch (error) {
       return resGagal (res, 500, "error", error.message); 
    }
}

const getByIdPenulis = async (req, res) => {
    try {
        const id = req.params.id;
        const data = await cariPenulis(id);
        return resSukses(res, 200, "success", "id peserta", data);
    } catch (error) {
         return resGagal (res, 500, "error", error.message);
        
    }
};

const createPenulis = async (req, res) => {
    try {
        const {nama_penulis, alamat} = req.body;
        const body = {nama_penulis, alamat};
        const data = await tambahPenulis(body);
        return resSukses(res, 200, "success", "Data ditambahkan", data);
    } catch (error) {
        return resGagal (res, 500, "error", error.message);
        
    }
};

const updatePenulis = async (req, res) => {
    try {
        const id = req.params.id;
        const {nama_penulis, alamat} = req.body;
        const body = {nama_penulis, alamat}
        const data = await ubahPenulis(id, body);
        return resSukses(res, 200, "success", "Data diubah", data);
    } catch (error) {
        return resGagal (res, 500, "error", error.message);
    }
};

const ngapusPenulis = async (req, res) => {
    try {
        const id = req.params.id;
        const data = await hapusPenulis(id);
        return resSukses(res, 200, "success", "Data dihapus", data);
    } catch (error) {
        return resGagal (res, 500, "error", error.message);
    }
}

module.exports = {
    getPenulis, 
    getByIdPenulis, 
    createPenulis, 
    updatePenulis,
    ngapusPenulis
}