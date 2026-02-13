const express = require("express");
const router = express.Router();
const {getBuku, getById, createBuku, updateBuku, hapusBuku} = require("./controller.js")
const {validateCreateBuku, validateUpdateBuku, validateId} = require("./middleware.js")

router.get("/", getBuku);
router.get("/cari/:id", validateId, getById);
router.post("/tambah", validateCreateBuku, createBuku);
router.patch("/ubah/:id", validateId, validateUpdateBuku, updateBuku);
router.delete("/hapus/:id", validateId, hapusBuku)

module.exports = router