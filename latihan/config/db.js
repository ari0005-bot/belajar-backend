import mysql from "mysql2/promise";

const conek = mysql.createPool({
  host: "localhost",
  user: "ari",
  password: "12345",
  database: "db_latihan",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// fungsi untuk cek koneksi
const cekConek = async () => {
  try {
    const conn = await conek.getConnection();
    conn.release();
    return true;
  } catch (error) {
    console.error("DB Error:", error.message);
    return false;
  }
};

export { conek, cekConek };
