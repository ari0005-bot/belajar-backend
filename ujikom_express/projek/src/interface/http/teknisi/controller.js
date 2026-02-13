const {tampilTeknisi, tampilTeknisiById,
    tambahTeknisi,
    ubahTeknisi,
    hapusTeknisi} = require('../teknisi/service.js');

const {resSukses, resGagal} = require("../../../shared/helpers/payload.js");

 const getTeknisi = async (req, res) => {
        try {
            const data = await tampilTeknisi();
            return resSukses(res, 200, "success", "Data Teknisi", data);
        } catch (error) {
            return resGagal(res, 500, "error", error.message);
        };
    };

    const byIdTeknisi = async (req, res) => {
        try {
            const id = req.params.id;
            const data = await tampilTeknisiById(id);
            return resSukses(res, 200, "success", "Data Teknisi", data);
        } catch (error) {
            return resGagal(res, 500, "error", error.message);
        };
    };

    const createTeknisi = async (req, res) => {
        try {
            const payload = req.body;
            const data = await tambahTeknisi(payload);
            return resSukses(res, 201, "success", "Teknisi berhasil ditambahkan", data);
        } catch (error) {
            return resGagal(res, 500, "error", error.message);
        };
    };

    const updateTeknisi = async (req, res) => {
        try {
            const id = req.params.id;
            const payload = req.body;
            const data = await ubahTeknisi(id, payload);
            return resSukses(res, 200, "success", "Teknisi berhasil diupdate", data);
        } catch (error) {
            return resGagal(res, 500, "error", error.message);
        };
    };

    const deleteTeknisi = async (req, res) => {
        try {
            const id = req.params.id;
            await hapusTeknisi(id);
            return resSukses(res, 200, "success", "Teknisi berhasil dihapus");
        } catch (error) {
            return resGagal(res, 500, "error", error.message);
        };
    };

module.exports = {
    getTeknisi,
    byIdTeknisi,
    createTeknisi,
    updateTeknisi,
    deleteTeknisi
};