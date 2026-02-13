import express from "express";
import { cari, countSantri, filterNilai, getAllData, getById, hapus, tambah, update, } from "./controller/santriController.js";

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/santri", getAllData);
app.get("/santri/:id", getById);
app.get("/santri/cari", cari);
app.post("/santri", tambah);
app.delete("/santri/:id", hapus);
app.put("/santri/:id", update);
app.get("/santri-nilai", filterNilai);
app.get("/santri-count", countSantri);



app.listen(PORT, () => {
    console.log("Server dijalankan");
});
