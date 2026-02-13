import { data } from "../models/data.js";
import { 
    responSukses, 
    responNotFound, 
    responValidasi 
} from "../response/res.js";

// GET semua data
const getAllData = (req, res) => {
    return responSukses(res, 200, "Data santri", data);
};

// GET by ID
const getById = (req, res) => {
    const id = parseInt(req.params.id);
    const santri = data.find(item => item.id === id);

    if (!santri) {
        return responNotFound(res, "Santri tidak ditemukan");
    }

    return responSukses(res, 200, "Detail santri", santri);
};

// POST tambah data
const tambah = (req, res) => {
    const { nama, nilai } = req.body;

    if (!nama || nilai === undefined) {
        return responValidasi(res, "Nama dan nilai wajib diisi");
    }

    const id = data.length ? data[data.length - 1].id + 1 : 1;

    const santriBaru = { id, nama, nilai };
    data.push(santriBaru);

    return responSukses(res, 201, "Data berhasil ditambahkan", santriBaru);
};

// PUT update data
const update = (req, res) => {
    const id = parseInt(req.params.id);
    const { nama, nilai } = req.body;

    const index = data.findIndex(item => item.id === id);

    if (index === -1) {
        return responNotFound(res, "Santri tidak ditemukan");
    }

    if (!nama || nilai === undefined) {
        return responValidasi(res, "Nama dan nilai wajib diisi");
    }

    data[index] = { id, nama, nilai };

    return responSukses(res, 200, "Data berhasil diupdate", data[index]);
};

// DELETE data
const hapus = (req, res) => {
    const id = parseInt(req.params.id);
    const index = data.findIndex(item => item.id === id);

    if (index === -1) {
        return responNotFound(res, "Santri tidak ditemukan");
    }

    const deleted = data.splice(index, 1);

    return responSukses(res, 200, "Data berhasil dihapus", deleted[0]);
};

// SEARCH (by nama)
const search = (req, res) => {
    const { nama } = req.query;

    if (!nama) {
        return responValidasi(res, "Query nama wajib diisi");
    }

    const hasil = data.filter(item =>
        item.nama.toLowerCase().includes(nama.toLowerCase())
    );

    return responSukses(res, 200, "Hasil pencarian", hasil);
};

export {
    getAllData,
    getById,
    tambah,
    update,
    hapus,
    search
};
