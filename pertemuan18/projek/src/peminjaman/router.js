const express = require("express");
const {getPeminjam, getPeminjamById, createPeminjam, deletePeminjam} = require("./controller.js");
const uploadPeminjam = require("../middleware/uploadFile.js");
const router = express.Router();

router.get("/", getPeminjam);
router.get("/cari/:id", getPeminjamById);
router.post("/create", uploadPeminjam.fields([
    { name: 'foto_pinjam', maxCount: 1 },
    { name: 'foto_kembali', maxCount: 1 }
]), createPeminjam);
router.delete("/hapus/:id", deletePeminjam);

module.exports = router;