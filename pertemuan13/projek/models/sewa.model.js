import { koneksi } from "../config/db.js";

const getAllSewa = async () => {
  const sql = `
    SELECT 
      ts.id AS sewa_id,
      ts.nama_penyewa,
      ts.checkin,
      ts.checkout,
      ts.gedung_id,
      tg.nama_gedung,
      tg.lokasi,
      tg.kategori,
      tg.harga
    FROM tbl_sewa AS ts
    INNER JOIN tbl_gedung AS tg ON ts.gedung_id = tg.id
  `;

  const [data] = await koneksi.query(sql);
  return data;
};

const getSewaById = async (id) => {
  const sql = `
    SELECT 
      ts.id AS sewa_id,
      ts.nama_penyewa,
      ts.checkin,
      ts.checkout,
      ts.gedung_id,
      tg.nama_gedung,
      tg.lokasi,
      tg.kategori,
      tg.harga
    FROM tbl_sewa AS ts
    INNER JOIN tbl_gedung AS tg ON ts.gedung_id = tg.id
    WHERE ts.id = ?
  `;

  const [data] = await koneksi.query(sql, [id]);
  return data;
};

const tambahSewa = async (nama_penyewa, checkin, checkout, gedung_id) => {
  const sql = `
    INSERT INTO tbl_sewa (nama_penyewa, checkin, checkout, gedung_id) 
    VALUES (?, ?, ?, ?)
  `;

  const [data] = await koneksi.query(sql, [nama_penyewa, checkin, checkout, gedung_id]);
  return data;
};

const hapusSewa = async (id) => {
  const sql = "DELETE FROM tbl_sewa WHERE id = ?";
  
  const [data] = await koneksi.query(sql, [id]);
  return data;
};

const updateSewa = async (id, nama_penyewa, checkin, checkout, gedung_id) => {
  const sql = `
    UPDATE tbl_sewa 
    SET nama_penyewa = ?, checkin = ?, checkout = ?, gedung_id = ? 
    WHERE id = ?
  `;

  const [data] = await koneksi.query(sql, [nama_penyewa, checkin, checkout, gedung_id, id]);
  return data;
};

const getSewaByGedung = async (gedung_id) => {
  const sql = `
    SELECT 
      ts.id AS sewa_id,
      ts.nama_penyewa,
      ts.checkin,
      ts.checkout,
      ts.gedung_id,
      tg.nama_gedung,
      tg.lokasi,
      tg.kategori,
      tg.harga
    FROM tbl_sewa AS ts
    INNER JOIN tbl_gedung AS tg ON ts.gedung_id = tg.id
    WHERE ts.gedung_id = ?
  `;

  const [data] = await koneksi.query(sql, [gedung_id]);
  return data;
};

export {
  getAllSewa,
  getSewaById,
  tambahSewa,
  hapusSewa,
  updateSewa,
  getSewaByGedung
};
