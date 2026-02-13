import { koneksi } from "../config/db.js";
import { responSukses, responError } from "../payload/payload.js";

const getUser = async (req, res) => {
    //jalanin query nya
    try {
        const sql = "SELECT * FROM user";
        const [ data ] = await koneksi.query(sql);
        
        const a = data;
        return responSukses(res, 200, "succes", "Data user", a);

    } catch (error) {
        return responError(500, "Data tidak ditemukan");
    } 
};

const getId = async(req, res) => {
    try {
        const id = req.params.id;
        const [data] = await koneksi.query("SELECT * FROM user where id_user=?", [
            id
        ]);
        return responSukses(res, 200, "succes", "ID", data)
    } catch (error) {
        return responError(500, "Id tidak ditemukan");
    }
};

const hapusData = async (req, res) => {
    try {
        const id = req.params.id;
        
        await koneksi.query("DELETE FROM user WHERE id_user = ?", [id]);
        
        return responSukses(res, 200, "succes", "Data berhasil dihapus");
    } catch (error) {
        return responError(500, "Data tidak ditemukan");
    }
};

const tambahData = async (req, res) => {
    try {
        const { username, email, status } = req.body;
        // jalankeun query na
       const [data] = await koneksi.query("INSERT INTO user (username, email, status) VALUES (?, ?, ?)", [
            username,
            email,
            status
        ]);

        const b = data.insertId;
        const [dataId] = await koneksi.query("SELECT * from user where id_user=?", b)
        return responSukses(res, 201, "succes", "Data berhasil ditambahkan", dataId)
        
    } catch (error) {
        return responError(500, "gagal ditambahkan");
        
    }
}

const updateData = async (req, res) => {
    try {
        const id = req.params.id;
        const { username, email, status } = req.body;

        await koneksi.query("UPDATE user SET username = ?, email = ?, status = ? WHERE id_user = ?", [
            username,
            email,
            status,
            id
        ]);

        return responSukses(res, 200, "succes", "Data berhasil update", id)
    } catch (error) {
        return responError(500, "Data tidak ditemukan");
        
    }
}



export {getUser, getId, hapusData, tambahData, updateData};