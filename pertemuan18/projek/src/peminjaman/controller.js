const fs = require("fs");
const path = require("path");
const {tampilPeminjam, cariIdPeminjam, tambahPeminjam, ubahPeminjam, hapusPeminjam} = require("./service.js");

const getPeminjam = async (req, res) => {
    try {
        const data = await tampilPeminjam();
        return res.status(200).json({
        message: 'Data peminjaman', data
    })
    } catch (error) {
        return res.status(500).json({
        message: error.message
    })
    }
}

const getPeminjamById = async (req, res) => {
    try {
        const id = req.params.id;
        const data = await cariIdPeminjam(id);
        return res.status(200).json({
            message: "ID Data Peminjaman", data
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
};

const createPeminjam = async (req, res) => {
    try {
        const {
            tgl_pinjam,
            tgl_kembali,
            status,
            keperluan,
            kondisi_terbaru
        } = req.body;
    
        const foto_pinjam = req.files?.foto_pinjam
            ? path.basename(req.files.foto_pinjam[0].path)
            : null;

        const foto_kembali = req.files?.foto_kembali
            ? path.basename(req.files.foto_kembali[0].path)
            : null;

        const body = {
            tgl_pinjam,
            tgl_kembali,
            status,
            keperluan,
            kondisi_terbaru,
            foto_pinjam,
            foto_kembali
        };

        await tambahPeminjam(body);

        return res.status(201).json({
            message: "Data berhasil ditambahkan",
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message,
        });
    }
};


const deletePeminjam = async (req, res) => {
    try {
        const id = req.params.id;
        const data = await hapusPeminjam(id);
        return res.status(200).json({
            message: "Data berhasil dihapus", data
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}

module.exports = {
    getPeminjam,
    getPeminjamById,
    createPeminjam,
    deletePeminjam
}