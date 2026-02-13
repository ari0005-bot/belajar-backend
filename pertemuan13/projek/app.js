import { koneksi, cekKoneksi } from "./config/db.js";
import express from "express";
import gedungRouter from "./router/gedungRouter.js";
import sewaRouter from "./router/sewaRouter.js";

const app = express();
const PORT = 5000;

app.use(express.json());

app.use("/", gedungRouter);
app.use("/", sewaRouter);

// app.get("/", async (req, res) => {
//   const hasil = await cekKoneksi();
//   if (hasil) {
//     // return res.status(200).json({ message: "berhasil" });
//   }
//   return res.status(500).json({ message: "gagal" });
// });

app.listen(PORT, () => {
  console.log("server berjalan...");
});
