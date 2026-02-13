const { Jurusan } = require('../db/models');

const validasiJurusan = (req, res, next) => {
    const { nama_jurusan } = req.body;
    
    if (!nama_jurusan) {
        return res.status(400).json({ 
            error: 'nama_jurusan wajib diisi' 
        });
    }
    
    if (typeof nama_jurusan !== 'string') {
        return res.status(400).json({ 
            error: 'nama_jurusan harus berupa string' 
        });
    }
    
    if (nama_jurusan.trim().length === 0) {
        return res.status(400).json({ 
            error: 'nama_jurusan tidak boleh kosong' 
        });
    }
    
    if (nama_jurusan.length > 50) {
        return res.status(400).json({ 
            error: 'nama_jurusan maksimal 50 karakter' 
        });
    }
    
    next();
};

const cekJurusanExist = async (req, res, next) => {
    try {
        const { id } = req.params;
        const jurusan = await Jurusan.findByPk(id);
        
        if (!jurusan) {
            return res.status(404).json({ 
                error: 'Jurusan tidak ditemukan' 
            });
        }
        
        req.jurusan = jurusan;
        next();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const cekNamaJurusanUnique = async (req, res, next) => {
    try {
        const { nama_jurusan } = req.body;
        const { id } = req.params;
        
        const existingJurusan = await Jurusan.findOne({
            where: { 
                nama_jurusan,
                ...(id && { id: { [require('sequelize').Op.ne]: id } })
            }
        });
        
        if (existingJurusan) {
            return res.status(400).json({ 
                error: 'Nama jurusan sudah digunakan' 
            });
        }
        
        next();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const logActivity = (req, res, next) => {
    const timestamp = new Date().toISOString();
    const method = req.method;
    const url = req.originalUrl;
    const ip = req.ip || req.connection.remoteAddress;
    
    console.log(`[${timestamp}] ${method} ${url} - IP: ${ip}`);
    next();
};

module.exports = {
    validasiJurusan,
    cekJurusanExist,
    cekNamaJurusanUnique,
    logActivity
};