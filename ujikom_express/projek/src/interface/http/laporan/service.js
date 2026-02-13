const db = require("../../db/models/index.js");
const Laporan = db.Laporan;

const tampilLaporan = async () => {
    return await Laporan.findAll({
        include: [{
            model: db.Teknisi,
            as: 'teknisi',
            attributes: ['id', 'nama_teknisi', 'spesialisasi'],
            required: false
        }]
    });
};

const tambahLaporan = async (body) => {
    const result = await Laporan.create(body);
    return {
        status: result.status,
        id: result.id,
        nama_pelapor: result.nama_pelapor,
        kelas: result.kelas,
        deskripsi: result.deskripsi,
        foto_kerusakan: result.foto_kerusakan,
        teknisiId: result.teknisiId,
        createdAt: result.createdAt,
        updatedAt: result.updatedAt
    };
};

const cariLaporan = async (id) => {
    return await Laporan.findByPk(id, {
        include: [{
            model: db.Teknisi,
            as: 'teknisi',
            attributes: ['id', 'nama_teknisi', 'spesialisasi'],
            required: false
        }]
    });
}

const updateLaporan = async (id, body) => {
    console.log('Updating laporan with ID:', id);
    console.log('Update data:', body);
    
    const result = await Laporan.update(body, {
        where: { id },
        returning: true
    });
    
    console.log('Update result:', result);
    
    if (result[0] === 0) {
        throw new Error('Laporan not found');
    }
    
    return await cariLaporan(id);
}

const deleteLaporan = async (id) => {
    const result = await Laporan.destroy({
        where: { id }
    });
    
    if (result === 0) {
        throw new Error('Laporan not found');
    }
    
    return null;
}

module.exports = {
    tampilLaporan,
    tambahLaporan,
    cariLaporan,
    updateLaporan,
    deleteLaporan
}