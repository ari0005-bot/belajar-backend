const express = require("express");
const tampilbyId = require("../controller/controller.js");
const { cekId } = require("../middleware/mid.js")
const data = require("../models/data.js");

const router = express.Router()

// kalau targetnya itu params
// tandanya da : (titik dua)

// kalau tergetnya itu query
// tandanya ada "key=" (pas di cek di postman)

// GET all data
router.get("/", (req, res) => {
    return res.status(200).json({data});
});

// GET by ID dengan middleware
router.get("/cari/:id", cekId, tampilbyId);

// POST tambah data
router.post("/", (req, res) => {
    const { nama } = req.body;
    if (!nama) {
        return res.status(400).json({message: "Nama harus diisi"});
    }
    
    const newId = data.length > 0 ? Math.max(...data.map(d => d.id)) + 1 : 1;
    const newData = { id: newId, nama };
    data.push(newData);
    
    return res.status(201).json({message: "Data berhasil ditambahkan", data: newData});
});

// PUT update data
router.put("/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { nama } = req.body;
    
    const index = data.findIndex(item => item.id === id);
    if (index === -1) {
        return res.status(404).json({message: "Data tidak ditemukan"});
    }
    
    if (!nama) {
        return res.status(400).json({message: "Nama harus diisi"});
    }
    
    data[index].nama = nama;
    return res.status(200).json({message: "Data berhasil diupdate", data: data[index]});
});

// DELETE data
router.delete("/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = data.findIndex(item => item.id === id);
    
    if (index === -1) {
        return res.status(404).json({message: "Data tidak ditemukan"});
    }
    
    const deletedData = data.splice(index, 1);
    return res.status(200).json({message: "Data berhasil dihapus", data: deletedData[0]});
});

module.exports = router;