import express from "express";
import { koneksi, cekKoneksi } from "./config/db.js";
import userRoute from "./router/rout.js"
// import { getUser } from "./controller/userController.js";

const app = express();
const PORT = 5000;

app.use(express.json());

// Endpoint cek koneksi database
// app.get("/cekdb", async (req, res) => {
//   try {
//     const hasil = await cekKoneksi();
//     if (hasil) {
//       return res.status(200).json({ message: "Koneksi berhasil" });
//     }
//     return res.status(500).json({ message: "Koneksi tidak berhasil" });
//   } catch (err) {
//     return res.status(500).json({ message: "Error", error: err.message });
//   }
// });

// Endpoint user
app.use("/user", userRoute);


app.listen(PORT, 
  console.log(`Server berjalan di port ${PORT}`)
);
