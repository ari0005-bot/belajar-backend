// disini semua query akan ada disini
const db = require("../db/models/index.js");
const {Buku} = db;

const tampilBuku = async () => {
    return await Buku.findAll({
        include: [
            {
                association: 'kategori',
                attributes: ['id', 'nama_kategori']
            },
            {
                association: 'penulis', 
                attributes: ['id', 'nama_penulis']
            }
        ]
    });
};

const tambahBuku = async (body) => {
    return await Buku.create(body);
};

const cariBuku = async (id) => {
    return await Buku.findByPk(id, {
        include: [
            {
                association: 'kategori',
                attributes: ['id', 'nama_kategori']
            },
            {
                association: 'penulis',
                attributes: ['id', 'nama_penulis']
            }
        ]
    });
};

const ubahBuku = async (id, body) => {
    const data = await Buku.findByPk(id);
    await data.update(body);
    return data;
};

const hapusBuku = async (id) => {
    return await Buku.destroy({where: {id}});
};

module.exports = {
    tampilBuku, 
    tambahBuku, 
    cariBuku, 
    ubahBuku, 
    hapusBuku
}
