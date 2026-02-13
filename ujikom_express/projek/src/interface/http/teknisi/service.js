const db = require("../../db/models/index.js");
const Teknisi = db.Teknisi;

const tampilTeknisi = async () => {
    return await Teknisi.findAll();
};

const tampilTeknisiById = async (id) => {
    return await Teknisi.findByPk(id);
};

const tambahTeknisi = async (payload) => {
    return await Teknisi.create(payload);
};

const ubahTeknisi = async (id, payload) => {
    const teknisi = await Teknisi.findByPk(id);
    if (!teknisi) throw new Error("Teknisi tidak ditemukan");
    return await teknisi.update(payload);   
}

const hapusTeknisi = async (id) => {
    const teknisi = await Teknisi.findByPk(id);
    if (!teknisi) throw new Error("Teknisi tidak ditemukan");
    return await teknisi.destroy();
};

module.exports = {
    tampilTeknisi,
    tampilTeknisiById,
    tambahTeknisi,
    ubahTeknisi,
    hapusTeknisi
};