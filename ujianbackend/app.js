import express from "express";
import { koneksi, cekKoneksi } from "./src/infrastructure/database/db.js";
import router from "./src/interface/http/routes/tracerRoutes.js";

const app = express();
app.use (express.json());
const PORT = 5000;

app.get("/", async (req, res) => {
  try {
    const cek = await cekKoneksi();

    if (!cek) {
      return res.status(500).json({Message: "Koneksi gagal"})
    }
    return res.status(200).json({message : "Data tracer"})
  } catch (error) {
    
  }
})

app.use("/api/tracer", router);

app.listen(PORT, () => {
  console.log("server berjalan...");
});
