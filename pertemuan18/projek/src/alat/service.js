const { where } = require("sequelize");
const db = require("../db/models/index.js");
const {Alat} = db;

const tampilAlat = async () => {
    return await Alat.findAll()
};

const tambahAlat = async (body) => {
    return await Alat.create(body);
};

const cariId = async (id) => {
    return await Alat.findByPk(id);
};

const ubahAlat = async (id, body) => {
    const alat = await cariId(id);
    return alat.update(body);
};

const hapusAlat = async (id) => {
    const result = await Alat.destroy({
        where: { id: id },
    });
    
    if (result === 0) {
        throw new Error('Id tidak ditemukan');
    }
    
    return null
};

module.exports = {
    tambahAlat,
    cariId,
    ubahAlat,
    hapusAlat,
    tampilAlat
}