const fs = require("fs");
const path = require("path");
const { tambahAlat,
    cariId,
    ubahAlat,
    hapusAlat,
    tampilAlat} = require("./service.js");

    const getAlat = async (req, res) => {
        try {
            const data = await tampilAlat();
            return res.status(201).json({
            message: 'Data alat', data
        })
        } catch (error) {
            return res.status(500).json({
            message: error.message
        })
        }
    }

const createAlat = async (req, res) => {
    try {
        const {kode_alat, nama_alat, kategori, kondisi, lokasi, stok} = req.body;
        let foto_barang = null;
        if (req.file) {
            // console.log(req.file);
            // path basename digunakan untuk membaca full fatch dari direktori yang dimaksud
            // ini contohnya src/uploads/foto_alat-1769574062797-385646126.mp4
            // tapi akan membaca nama file nya aja
            foto_barang = path.basename(req.file.path)
        }
        const body = {
            kode_alat, 
            nama_alat, 
            kategori, 
            kondisi, 
            lokasi, 
            stok,
            foto_barang
        };

        await tambahAlat(body)
        return res.status(201).json({
            message: 'Data berhasil ditambahkan'
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
};

const getById = async (req, res) => {
    try {
        const id = req.params.id;
        const data = await cariId(id);
        return res.status(201).json({
            message: "ID Data Alat", data
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
};

const updateAlat = async (req, res) => {
    try {
        const id = req.params.id;
        const body = req.body;
        if (req.file) {
            body.foto_barang = path.basename(req.file.path)
        };

        const data = await ubahAlat(id, body);
        return res.status(201).json({
            message: "Data berhasil diubah", data
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
};

const deleteAlat = async (req, res) => {
    try {
        const id = req.params.id;
        const data = await hapusAlat(id);
        return res.status(201).json({
            message: "Data berhasil dihapus", data
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}

module.exports = { createAlat, getById, updateAlat, deleteAlat, getAlat }
