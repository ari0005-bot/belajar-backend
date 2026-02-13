import { data } from "../models/data.js";
import { responSukses, responNotFound, responValidasi } from "../response/res.js";

    

// Ini nanti isinya adalah fungsi fungsi 
// yang digunakan untuk mengelola logika proses
// dalam kasus ini berarti kita akan membuat fungsi
// tampil data, get id, update, delete

const getAllData = (req, res) => {

    return responSukses(res, 200, "Data santri", data);
};

const getById = (req, res) => {
    const id = parseInt(req.params.id);
    const santri = data.find(item => item.id === id);

    if (!santri) {
        return responNotFound(res, "Santri tidak ditemukan");
    }

    return responSukses(res, 200, "Detail santri", santri);
};

const tambah = (req, res) => {
    const { nama, nilai } = req.body;

    const a = {id: data.length + 1, nama, nilai};
    data.push(a);

    return responSukses(res, 201, "Data berhasil ditambahkan", a);
};

const cari = (req, res) => {
    const { nama } = req.query;

    if (!nama) {
        return responSukses(res, 200, "Data santri", data);
    }

    const hasil = data.filter(snt =>
        snt.nama.toLowerCase().includes(nama.toLowerCase())
    );

    if (hasil.length === 0) {
        return responNotFound(res, "Data santri tidak ditemukan");
    }

    return responSukses(res, 200, "Hasil pencarian santri", hasil);
};


const hapus = (req, res) => {
    const id = parseInt(req.params.id);
    const index = data.findIndex(item => item.id === id);

    if (index === -1) {
        return responNotFound(res, "Santri tidak ditemukan");
    }

    const deleted = data.splice(index, 1);

    return responSukses(res, 200, "Data berhasil dihapus", deleted[0]);
};

const update = (req, res) => {
    const id = parseInt(req.params.id);
    const { nama, nilai } = req.body;

    if (!nama || nilai === undefined) {
        return responValidasi(res, "Nama dan nilai wajib diisi");
    }

    const index = data.findIndex(item => item.id === id);

    if (index === -1) {
        return responNotFound(res, "Santri tidak ditemukan");
    }

    data[index] = {
        id,
        nama,
        nilai
    };

    return responSukses(res, 200, "Data santri berhasil diupdate", data[index]);
};

const filterNilai = (req, res) => {
    const min = parseInt(req.query.min);

    if (isNaN(min)) {
        return responValidasi(res, "Parameter min harus berupa angka");
    }

    const hasil = data.filter(item => item.nilai >= min);

    if (hasil.length === 0) {
        return responNotFound(res, "Tidak ada santri dengan nilai tersebut");
    }

    return responSukses(
        res,
        200,
        `Santri dengan nilai >= ${min}`,
        hasil
    );
};

const countSantri = (req, res) => {
    const total = data.length;

    return responSukses(res,
        200,
        "Jumlah total santri",
        { total }
    );
};




export{ 
    getAllData,
    getById,
    tambah,
    cari,
    hapus,
    update,
    filterNilai,
    countSantri
 };