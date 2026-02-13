const express = require("express");
const sequelize = require("./config/koneksi.js");

const kategoriRouter = require("./kategori/router.js");
const penulisRouter = require("./penulis/router.js");
const bukuRouter = require("./buku/router.js");


const app = express();
const PORT = 3000;

// app.get("/", async (req, res) => {
//     try {
//         await sequelize.authenticate();
//         return res.json({message: "Database berhasil terkoneksi"})
//     } catch (error) {
//         return res.json({message: error.message})
//     }
// })

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use("/kategori", kategoriRouter);
app.use("/penulis", penulisRouter);
app.use("/buku", bukuRouter);


app.listen(PORT, () => {
    console.log(`Server berjalan di port ${PORT}`);
});