const express = require("express");
const router = express.Router();
const {getKategori, getById, createKategori, updateKategori, hapusKategori} = require("./controller.js")
const {validateCreateKategori, validateUpdateKategori, validateId} = require("./middleware.js")

router.get("/", getKategori);
router.get("/cari/:id", validateId, getById);
router.post("/tambah", validateCreateKategori, createKategori);
router.patch("/ubah/:id", validateId, validateUpdateKategori, updateKategori);
router.delete("/hapus/:id", validateId, hapusKategori)

module.exports = router