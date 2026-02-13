import { koneksi } from "../db.js";

const getAllTracer = async () => {
  const sql = "SELECT * FROM tracer_barang";
  const [data] = await koneksi.query(sql);
  return data;
};

const getTracerId = async (id) => {
  const sql = "SELECT * FROM tracer_barang WHERE id_tracer = ?";
  
  const [data] = await koneksi.query(sql, [id]);
  return data;
};

const tambahData = async (newData) => {
  const sql = "INSERT INTO tracer_barang (nama_barang, lokasi, deskripsi, status, tgl_lapor, kontak_pelapor) VALUES (?, ?, ?, ?, ?, ?)";
  const [result] = await koneksi.query(sql, [
    newData.nama_barang,
    newData.lokasi,
    newData.deskripsi,
    newData.status ,
    newData.tgl_lapor || new Date().toISOString().slice(0, 10), 
    newData.kontak_pelapor
  ]);
  
  const [newDataInserted] = await koneksi.query(
    "SELECT * FROM tracer_barang WHERE id_tracer = ?", 
    [result.insertId]
  );
  
  return newDataInserted[0]; 
}

const getByNamaBarang = async (nama_barang) => {
  const sql = `SELECT * FROM tracer_barang WHERE nama_barang = ?`;
  const [data] = await koneksi.query(sql, [nama_barang]);
  return data;
};

const hapusTracerById = async (id) => {
  const sql = "DELETE FROM tracer_barang WHERE id_tracer = ?";
  const [result] = await koneksi.query(sql, [id]);
  return result;
};

const ubahData = async (id, data) => {
  const sql = `
    UPDATE tracer_barang 
    SET 
      nama_barang = ?, 
      lokasi = ?, 
      deskripsi = ?, 
      status = ?, 
      tgl_lapor = ?, 
      kontak_pelapor = ?
    WHERE id_tracer = ?
  `;

  const [result] = await koneksi.query(sql, [
    data.nama_barang,
    data.lokasi,
    data.deskripsi,
    data.status,
    data.tgl_lapor || new Date().toISOString().slice(0, 10),
    data.kontak_pelapor,
    id
  ]);

  if (result.affectedRows === 0) return null;

  const [updatedData] = await koneksi.query(
    "SELECT * FROM tracer_barang WHERE id_tracer = ?",
    [id]
  );

  return updatedData[0];
};

const getNamaSama = async (nama_barang, id) => {
  const sql = `
    SELECT * FROM tracer_barang 
    WHERE nama_barang = ? AND id_tracer != ?
  `;
  const [data] = await koneksi.query(sql, [nama_barang, id]);
  return data;
};

const searchStatus = async (status) => {
  const sql = "SELECT * FROM tracer_barang WHERE status LIKE ?";
  const [rows] = await koneksi.query(sql, [`%${status}%`]);
  return rows;
};

const sortTracer = async (sortBy, sortOrder) => {
  
  const allowedColumns = ['nama_barang', 'lokasi', 'status', 'tgl_lapor'];
  const column = allowedColumns.includes(sortBy) ? sortBy : 'nama_barang';
  
  const order = sortOrder.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';
  
  const sql = `SELECT * FROM tracer_barang ORDER BY ${column} ${order}`;
  const [rows] = await koneksi.query(sql);
  return rows;
};

const getTracerStatistics = async () => {
  const [total] = await koneksi.query("SELECT COUNT(*) as total_laporan FROM tracer_barang");
  const [hilang] = await koneksi.query("SELECT COUNT(*) as hilang FROM tracer_barang WHERE status = 'hilang'");
  const [ditemukan] = await koneksi.query("SELECT COUNT(*) as ditemukan FROM tracer_barang WHERE status = 'ditemukan'");

  return {
    total_laporan: total[0].total_laporan,
    hilang: hilang[0].hilang,
    ditemukan: ditemukan[0].ditemukan,
  };
};

const getDashboardData = async () => {
  const [allTracerData] = await koneksi.query("SELECT * FROM tracer_barang");

  const [totalLaporanResult] = await koneksi.query("SELECT COUNT(*) AS total FROM tracer_barang");
  const total_laporan = totalLaporanResult[0].total;

  const [hilangResult] = await koneksi.query("SELECT COUNT(*) AS total FROM tracer_barang WHERE status = 'hilang'");
  const hilang = hilangResult[0].total;

  const [ditemukanResult] = await koneksi.query("SELECT COUNT(*) AS total FROM tracer_barang WHERE status = 'ditemukan'");
  const ditemukan = ditemukanResult[0].total;

  // Calculate percentages
  const persentase_hilang = total_laporan > 0 ? ((hilang / total_laporan) * 100).toFixed(2) : "0.00";
  const persentase_ditemukan = total_laporan > 0 ? ((ditemukan / total_laporan) * 100).toFixed(2) : "0.00";

  return {
    data_barang: allTracerData,
    total_laporan,
    hilang,
    ditemukan,
    persentase: {
      hilang: persentase_hilang,
      ditemukan: persentase_ditemukan,
    },
  };
};

export {
  getAllTracer,
  getTracerId,
  tambahData,
  getByNamaBarang,
  hapusTracerById,
  ubahData,
  getNamaSama,
  searchStatus,
  sortTracer,
  getTracerStatistics,
  getDashboardData
};

