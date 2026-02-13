const express = require("express");
const path = require("path");
const sequelize = require("./config/koneksi.js");
const routerAlat = require("./alat/router.js");
const routerPmj = require("./peminjaman/router.js");
const app = express();
const PORT = 5006;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// _dirname digunakan untuk membaca posisi direktori saat ini
// uploads itu adalah nama folder yang bisa diakses secara public
// biasanya express.static itu untuk resource css, js, file
// api adalah prefix untuk endpoint dari folder yang bisa di akses secara public
app.use("/api", express.static(path.join(__dirname, "uploads")));

app.use("/alat", routerAlat);
app.use("/peminjaman", routerPmj);

// app.get("/", async (req, res) => {
//     try {
//         await sequelize.authenticate();
//         return res.json({message: "Database berhasil terkoneksi"})
//     } catch (error) {
//         return res.json({message: error.message})
//     }
// })

app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});
