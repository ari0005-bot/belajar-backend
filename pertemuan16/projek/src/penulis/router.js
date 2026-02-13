const express = require("express");
const router = express.Router();
const {getPenulis,
    getByIdPenulis,
    createPenulis,
    updatePenulis,
    ngapusPenulis
} = require("./controller.js");
const {validateCreatePenulis, validateUpdatePenulis, validateId} = require("./middleware.js")

router.get("/", getPenulis);
router.get("/cari/:id", validateId, getByIdPenulis);
router.post("/tambah", validateCreatePenulis, createPenulis);
router.put("/ubah/:id", validateId, validateUpdatePenulis, updatePenulis);
router.delete("/hapus/:id", validateId, ngapusPenulis)


module.exports = router;