import express from "express";
import { koneksi, cekKoneksi } from "./config/db.js";
import  Router  from "./router/router.js";


const app = express();
app.use (express.json())
const PORT = 3000;
app.get("/", async (req, res) => {
   const cek = await cekKoneksi();
   if (cek) {
    return res.status(200).json({message: "data berhasil"})
   }
   return res.status(500).json({message: Error})
})

app.use("/api/produk", Router);

app.listen(PORT, () => {
    console.log(`sever berjalan ${PORT}`);
    
})