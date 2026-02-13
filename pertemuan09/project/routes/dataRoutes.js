import express from "express"; 
import { acara, create, detailAcara, getAll, hapus, joinAcara, ngapdete } from "../controller/control.js";
import { cekRole } from "../middleware/cekAkses.js"; 

const router = express.Router();

router.get("/peserta",cekRole, getAll);
router.get("/peserta/acara",cekRole, acara);
router.post("/acara/create",cekRole, create);
router.patch("/acara/update/:id",cekRole, ngapdete);
router.delete("/acara/delete/:id",cekRole, hapus);
router.post("/acara/join/:id",cekRole, joinAcara);
router.get("/acara/detail/:id",cekRole, detailAcara);

export default router;
