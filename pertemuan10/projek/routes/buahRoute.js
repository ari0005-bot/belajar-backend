// ini wajib kalau mau buat projek dengan konsep express router
import express from "express";
import { apalah, getData } from "../controllers/buahController.js";
import { cekRole } from "../middleware/cekAkses.js";

const router = express.Router();

router.get("/",cekRole, getData);
router.get ("/apalah", apalah)

export default router;
