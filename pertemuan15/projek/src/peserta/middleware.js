const { Peserta } = require('../db/models');

const cekPesertaExist = async (req, res, next) => {
    try {
        const { id } = req.params;
        const peserta = await Peserta.findByPk(id);
        
        if (!peserta) {
            return res.status(404).json({ 
                error: 'Peserta tidak ditemukan' 
            });
        }
        
        req.peserta = peserta;
        next();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const cekEmailUnique = async (req, res, next) => {
    try {
        const { email } = req.body;
        const { id } = req.params;
        
        const existingPeserta = await Peserta.findOne({
            where: { 
                email,
                ...(id && { id: { [require('sequelize').Op.ne]: id } })
            }
        });
        
        if (existingPeserta) {
            return res.status(400).json({ 
                error: 'Email sudah digunakan' 
            });
        }
        
        next();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const validasiStatusPeserta = (req, res, next) => {
    const { status } = req.body;
    
    if (status && !['active', 'inactive'].includes(status)) {
        return res.status(400).json({ 
            error: 'Status harus active atau inactive' 
        });
    }
    
    next();
};

const validasiJurusanId = async (req, res, next) => {
    try {
        const { jurusanId } = req.body;
        
        if (jurusanId !== null && jurusanId !== undefined) {
            const { Jurusan } = require('../db/models');
            const jurusan = await Jurusan.findByPk(jurusanId);
            
            if (!jurusan) {
                return res.status(400).json({ 
                    error: 'Jurusan tidak ditemukan' 
                });
            }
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
    cekPesertaExist,
    cekEmailUnique,
    validasiStatusPeserta,
    validasiJurusanId,
    logActivity
};