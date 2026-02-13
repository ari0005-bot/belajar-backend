import mysql from "mysql2/promise";

const koneksi = mysql.createPool({
    host: "localhost",
    user: "ari",
    password: "12345",
    database: "db_ujian",
    

    waitForConnections: true,
     connectionLimit: 10,
     queueLimit: 0
});

const cekKoneksi = async () => {
    try {
        const hasil = await koneksi.getConnection();
        console.log("Koneksi ke DB sedang berjalan");
        hasil.release();
        return true;
        
    } catch (error) {
        console.log("Gagal", error.message);
        return false;
        
    }
}

export {koneksi, cekKoneksi}