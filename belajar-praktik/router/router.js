import express from "express";
import { cari, getProduk, orderByWaktu, sortByHarga, tambah } from "../controller/control.js";

const router = express.Router();

router.get("/", getProduk);
router.post("/tambah", tambah);
router.get("/cari/:id", cari);
router.get("/order",orderByWaktu )
router.get("/sort", sortByHarga)

export default router;
