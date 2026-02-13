import express from "express";
import { getAllTracer, getId, tambahData, hapusData, update, searchByStatus, sortTracerController, getStatisticsController, getAllDataController, getDashboardController } from "../controller/tracerController.js";
import { chekin, validasiInput, validasiQuery } from "../middleware/tracerMiddleware.js";

const router = express.Router();

router.get("/", getAllTracer);
router.get("/cari/:id", chekin, getId);
router.post("/tambah", validasiInput, tambahData);
router.delete("/hapus/:id", chekin, hapusData);
router.patch("/ubah/:id", chekin, update);
router.get("/status", validasiQuery, searchByStatus);
router.get("/sort", validasiQuery, sortTracerController);
router.get("/statistik", getStatisticsController);
router.get("/dashboard", getDashboardController);

export default router;
