const express = require("express");
const router = express.Router();

const { getTeknisi } = require("./controller.js");

router.get("/", getTeknisi);
router.get("/cari/:id", getTeknisi);
router.post("/tambah", getTeknisi);
router.put("/ubah/:id", getTeknisi);
router.delete("/hapus/:id", getTeknisi);

module.exports = router;