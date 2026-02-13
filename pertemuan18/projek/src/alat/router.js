const express = require("express");
const {createAlat, getById, updateAlat, deleteAlat, getAlat} = require("./controller.js");
const uploadAlat = require("../middleware/uploadFile.js");
const router = express.Router();

router.get("/", getAlat)
router.get("/cari/:id", getById);
router.post("/create", uploadAlat.single("foto_barang"), createAlat);
router.patch("/ubah/:id",uploadAlat.single("foto_barang"), updateAlat)
router.delete("/hapus/:id", deleteAlat)

module.exports = router;