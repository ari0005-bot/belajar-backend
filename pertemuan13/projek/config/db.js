import mysql from "mysql2/promise";

const koneksi = mysql.createPool({
  host: "localhost",
  user: "ari",
  password: "12345",
  database: "db_penyewaan",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

const cekKoneksi = async () => {
  try {
    const result = await koneksi.getConnection();
    console.log("koneksi berjalan...");
    result.release();
    return true;
  } catch (error) {
    console.log("gagal masuk ke databases", error.message);
  }
};
export { koneksi, cekKoneksi };
