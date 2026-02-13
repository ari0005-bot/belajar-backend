import { data } from "../models/data.js";
import { data1 } from "../models/data.js";
import { responNotFound, responSukses, responValidasi } from "../response/respon.js";

const getAll = (req, res) => {
  return responSukses(res, 200, "Data peserta ", data);
};

const acara = (req, res) => {
    return responSukses(res, 200, "Data acara", data1)
}

const create = (req, res) => {
    const { nama_acara, tanggal, kuota, peserta = [] } = req.body;

    if (!nama_acara || !tanggal || !kuota) {
        return responNotFound(res, "Nama, Tanggal, Kuota tidak boleh kosong");
    }

    const cekNama = data1.find(
        (item) => item.nama_acara.toLowerCase() === nama_acara.toLowerCase()
    );

    if (cekNama) {
        return responNotFound(res, "Nama acara sudah terdaftar");
    }

    const a = {
        id: data1.length + 1,
        nama_acara,
        tanggal,
        kuota,
        peserta
    };

    data1.push(a);

        return responSukses(res, 201, "Data acara berhasil dibuat", a);
};

const ngapdete = (req, res) => {
    const id = parseInt(req.params.id); 
    const { nama_acara, tanggal, kuota, peserta = [] } = req.body;

    if (!nama_acara || !tanggal || kuota === undefined) {
        return responValidasi(res, "Nama, Tanggal, Kuota tidak boleh kosong");
    }

    const index = data1.findIndex(item => item.id === id);

    if (index === -1) {
        return responNotFound(res, "Data acara tidak ditemukan");
    }

    data1[index] = {
        id,
        nama_acara,
        tanggal,
        kuota,
        peserta
    };

    return responSukses(res, 200, "Data berhasil di update", data1[index]);
};


const hapus = (req, res) => {
    const id = parseInt(req.params.id);
    const index = data1.findIndex(item => item.id === id);

    if (index === -1) {
        return responNotFound(res, "Data tidak ditemukan")
    }

    const deleted = data1.splice(index, 1)

    return responSukses(res, 200, "Data berhasil dihapus", deleted[0])
}

const joinAcara = (req, res) => {
    const idAcara = parseInt(req.params.id);
    const { pesertaId } = req.body;

    const acara = data1.find(a => a.id === idAcara);
    if (!acara) {
        return responNotFound(res, "Maaf, data acara tidak ditemukan");
    }

    const peserta = data.find(p => p.id === pesertaId);
    if (!peserta) {
        return responNotFound(res, "Maaf, data Peserta tidak ditemukan");
    }

    if (acara.peserta.includes(pesertaId)) {
        return responValidasi(res, "Maaf, Peserta sudah terdaftar");
    }

    if (acara.peserta.length >= acara.kuota) {
        return responValidasi(res, "Kuota sudah penuh");
    }

    acara.peserta.push(pesertaId);

    return responSukses(res, 200, "Peserta berhasil ditambahkan", acara);
};

const detailAcara = (req, res) => {
    const idAcara = parseInt(req.params.id);

    const acara = data1.find(a => a.id === idAcara);
    if (!acara) {
        return responNotFound(res, "Data acara tidak ditemukan");
    }

    const pesertaDetail = acara.peserta.map(idPeserta => {
        return data.find(p => p.id === idPeserta);
    }).filter(p => p !== undefined);

    const result = {
        id: acara.id,
        nama: acara.nama_acara,
        tanggal: acara.tanggal,
        kuota: acara.kuota,
        peserta: pesertaDetail
    };

    return responSukses(res, 200, "Detail acara", result);
};





export { 
    getAll,
    acara,
    create,
    ngapdete,
    hapus,
    joinAcara,
    detailAcara
 };
