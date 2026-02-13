const { where } = require("sequelize");
const db = require("../db/models/index.js");
const { Peminjaman } = db;

const tampilPeminjam = async () => {
    return await Peminjaman.findAll()
};

const cariIdPeminjam = async (id) => {
    return await Peminjaman.findByPk(id)
};

const tambahPeminjam = async (body) => {
    return await Peminjaman.create(body);
};

const ubahPeminjam = async (id, body) => {
    const peminjam = await cariIdPeminjam(id);
    if (!peminjam) {
        throw new Error("Data tidak ditemukan");
    }
    return peminjam.update(body);
};


const hapusPeminjam = async (id) => {
    const result = await Peminjaman.destroy({
        where: { id: id },
    });
    
    if (result === 0) {
        throw new Error('Id tidak ditemukan');
    }
    
    return null;
};

module.exports = {
    tambahPeminjam,
    tampilPeminjam,
    cariIdPeminjam,
    ubahPeminjam,
    hapusPeminjam
}