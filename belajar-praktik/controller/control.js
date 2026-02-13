import { koneksi } from "../config/db.js";
import { resSukses, resError } from "../payload/payload.js";

const getProduk = async (req, res) => {
    try {
        const sql = "SELECT * FROM produk";
        const [data] = await koneksi.query(sql);

        return resSukses(res, 200, "succes", "Data produk", data)
    } catch (error) {
        return resError(404, "error", "Data produk tidak ditemukan");
    }
};

const tambah = async (req, res) => {
  try {
    const { nama_produk, stok, harga, crated_at } = req.body;

    const [data] = await koneksi.query(
      "INSERT INTO produk (nama_produk, stok, harga, crated_at) VALUES (?, ?, ?, NOW())",
      [nama_produk, stok, harga, crated_at]
    )
    
    // awas rawan typo broooo.....
    // kurung siku [] bukan kurung kurawal......
    const [dataId] = await koneksi.query(
        "SELECT * from produk WHERE id =?", [data.insertId]
    )

    return resSukses(res, 200, "success", "Data berhasil ditambahkan", dataId);

  } catch (error) {
    console.log(error);
    return resError(res, 500, "error", error.message);
  }
};

const cari = async (req, res) => {
    try {
        const id = req.params.id;
        const [data] = await koneksi.query("SELECT * FROM produk where id=?", [
            id
        ])
        return resSukses(res, 200, "succes", "ID", data)
    } catch (error) {
        return resError(res, 404, "error", error.message);
    }
}

const orderByWaktu = async (req, res) => {
  try {
    const [data] = await koneksi.query(
      "SELECT * FROM produk ORDER BY created_at DESC"
    );

    return resSukses(res, 200, "success", "Order Data Produk", data);
  } catch (error) {
    return resError(res, 500, error.message);
  }
};

const sortByHarga = async (req, res) => {
  try {
    const [data] = await koneksi.query(
      "SELECT * FROM produk WHERE harga > 170000"
    );

    return resSukses(res, 200, "success", "Sortir Data Produk", data);
  } catch (error) {
    return resError(res, 500, error.message);
  }
};

// const sortByHarga = async (req, res) => {
//   try {
//     // ambil nilai dari query string
//     const min = req.query.min || 0;   // default 0 kalau tidak dikirim

//     const [data] = await koneksi.query(
//       "SELECT * FROM produk WHERE harga > ?",
//       [min]
//     );

//     return resSukses(res, 200, "success", "Filter Harga Produk", data);
//   } catch (error) {
//     return resError(res, 500, error.message);
//   }
// };


export {getProduk, tambah, cari, orderByWaktu, sortByHarga}