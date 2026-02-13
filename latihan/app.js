import express from "express";
import {conek, cekConek } from "./config/db.js";

const app = express();
const PORT = 3001;

app.get("/", async (req, res) => {
    try {
        const cek = await cekConek();

        if (!cek) {
            return res.status(500).json({ message: "Koneksi database gagal" });
        }

        return res.status(200).json({ message: "Data produk" });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server berjalan di port ${PORT}`);
});
