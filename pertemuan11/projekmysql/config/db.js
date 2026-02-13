// import librarry mysql nya
import mysql from 'mysql2/promise';

const koneksi = mysql.createPool({
  host: 'localhost',
  user: 'ari',
  password: '12345',
  database: 'db_praktikum2026',
  
//   ini kaya mau buat antrian untuk koneksi berikutnya
  waitForConnections: true,

// ini maksimal koneksi yang bisa dibuat dalam 1 waktu
  connectionLimit: 10,
  
//   kalau di isi 0, maka antrian koneksinya unlimited
  queueLimit: 0,
});

// bikin fungsi untuk ngecek koneksinya berjalan atau nggak
const cekKoneksi = async () => {
    try {
        const hasil = await koneksi.getConnection();
        console.log("Koneksi ke DB sedang berjalan");
        hasil.release();
        return true;
    } catch (error) {
        console.log("Gagal:", error.message);
        return false; 
    }
}

export {koneksi, cekKoneksi}