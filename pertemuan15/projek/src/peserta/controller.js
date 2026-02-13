const { Peserta, Jurusan } = require('../db/models');

const getAll = async (req, res) => {
    try {
        const data = await Peserta.findAll({
            include: [{ model: Jurusan, as: 'jurusan' }]
        });
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const byId = async (req, res) => {
    try {
        const { id } = req.params;
        const data = await Peserta.findByPk(id, {
            include: [{ model: Jurusan, as: 'jurusan' }]
        });
        if (!data) return res.status(404).json({ message: "Data tidak ditemukan" });
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const create = async (req, res) => {
    try {
        const { nama_peserta, email, status, jurusanId } = req.body;
        
        if (!nama_peserta || !email) {
            return res.status(400).json({ error: 'nama_peserta dan email wajib diisi' });
        }
        
        const data = await Peserta.create({
            nama_peserta,
            email,
            status: status || 'active',
            jurusanId: jurusanId || null
        });
        
        res.status(201).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const update = async (req, res) => {
    try {
        const { id } = req.params;
        const { nama_peserta, email, status, jurusanId } = req.body;
        
        const data = await Peserta.findByPk(id);
        if (!data) return res.status(404).json({ message: "Data tidak ditemukan" });
        
        await data.update({
            nama_peserta,
            email,
            status,
            jurusanId
        });
        
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const remove = async (req, res) => {
    try {
        const { id } = req.params;
        
        const data = await Peserta.findByPk(id);
        if (!data) return res.status(404).json({ message: "Data tidak ditemukan" });
        
        await data.destroy();
        res.status(200).json({ message: "Data berhasil dihapus" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { getAll, byId, create, update, remove };