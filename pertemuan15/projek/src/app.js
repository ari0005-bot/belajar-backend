const express = require("express");
const sequelize = require("../src/config/koneksi.js");
const jurusanRouter = require("./jurusan/router.js")
const pesertaRouter = require("./peserta/router.js")

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", async (req, res) => {
    try {
        await sequelize.authenticate();
        return res.json({message: "Database berhasil terkoneksi"})
    } catch (error) {
        return res.json({message: error.message})
    }
})

app.use("/jurusan", jurusanRouter)
app.use("/peserta", pesertaRouter)

app.listen(PORT, () => {
    console.log(`Server berjalan di port ${PORT}`);
});