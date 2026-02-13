import { koneksi } from "../config/db.js";

const cekId = async (req, res, next) => {
    try {
        const id = req.params.id;
        const [data] = await koneksi.query("SELECT * from user where id_user=?", [id]);
        
        if (data.length === 0) {
            return res.status(404).json({ message: "Data tidak ditemukan" });
        }

        next();
    } catch (error) {
        return res.status(500).json({ message: "Terjadi kesalahan pada server", error: error.message });
    }
}

export { cekId };