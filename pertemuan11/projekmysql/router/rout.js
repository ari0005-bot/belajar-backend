import express from "express";
import { getId, getUser, hapusData, tambahData, updateData } from "../controller/userController.js";
import { cekId } from "../middleware/userMiddleware.js";

const router = express.Router();

router.get("/", getUser);
router.get("/cari/:id",cekId, getId);
router.delete("/hapus/:id", cekId, hapusData);
router.post("/tambah", tambahData);
router.put("/update/:id",cekId, updateData);

export default router;