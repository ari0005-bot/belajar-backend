// buat fungsi untuk mengecek kondisi sebelum masuk ke kondisinya
// cek validasi inputan dari user

const cekRole = (req, res, next) => {
    const user = true;
    if (!user) {
        res.status(403).json({message: "Maaf, anda tidak punya akses"});
    }
    next()
}

export {
    cekRole
}