// disini semua query akan ada disini
const db = require("../db/models/index.js");
const {Kategori} = db;

const tampilKategori = async () => {
    return await Kategori.findAll();
};

const tambahKAtegori = async (body) => {
    return await Kategori.create(body);
};

const cariKategori = async (id) => {
    return await Kategori.findByPk(id);
};

const ubahKategori = async (id, body) => {
    const data = await Kategori.findByPk(id);
    await data.update(body);
    return data;
};

const hapusKategori = async (id) => {
    return await Kategori.destroy({where: {id}});
};

module.exports = {
    tampilKategori, 
    tambahKAtegori, 
    cariKategori, 
    ubahKategori, 
    hapusKategori
}