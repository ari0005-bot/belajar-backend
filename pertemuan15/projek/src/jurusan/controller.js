const { Jurusan } = require('../db/models');

const getAll = async (req, res) => {
    try {
        const data = await Jurusan.findAll({
            order: [['id_jurusan', 'ASC']]
        });
        
        const response = {
            success: "succes",
            message: 'Data jurusan',
            data: data,
            total: data.length
        };
        
        res.status(200).json(response);
    } catch (error) {
        res.status(500).json({ 
            error: error.message 
        });
    }
};

const byId = async (req, res) => {
    try {
        const { id } = req.params;
        const data = await Jurusan.findByPk(id);
        if (!data) {
            return res.status(404).json({ 
                success: error,
                message: "Data tidak ditemukan" 
            });
        }
        
        const response = {
            success: "succes",
            message: 'Data jurusan',
            data: data
        };
        
        res.status(200).json(response);
    } catch (error) {
        res.status(500).json({ 
            error: error.message 
        });
    }
};

const create = async (req, res) => {
    try {
        const { nama_jurusan } = req.body;
        const data = await Jurusan.create({ nama_jurusan });
        
        const response = {
            success: true,
            message: 'Jurusan berhasil ditambahkan',
            data: data
        };
        
        res.status(201).json(response);
    } catch (error) {
        res.status(500).json({ 
            success: false,
            error: error.message 
        });
    }
};

const update = async (req, res) => {
    try {
        const { id } = req.params;
        const { nama_jurusan } = req.body;
        const data = await Jurusan.findByPk(id);
        if (!data) {
            return res.status(404).json({ 
                success: false,
                message: "Data tidak ditemukan" 
            });
        }
        await data.update({ nama_jurusan });
        
        const response = {
            success: true,
            message: 'Jurusan berhasil diupdate',
            data: data
        };
        
        res.status(200).json(response);
    } catch (error) {
        res.status(500).json({ 
            success: false,
            error: error.message 
        });
    }
};

const remove = async (req, res) => {
    try {
        const { id } = req.params;
        const data = await Jurusan.findByPk(id);
        if (!data) {
            return res.status(404).json({ 
                success: false,
                message: "Data tidak ditemukan" 
            });
        }
        await data.destroy();
        
        const response = {
            success: true,
            message: 'Jurusan berhasil dihapus'
        };
        
        res.status(200).json(response);
    } catch (error) {
        res.status(500).json({ 
            success: false,
            error: error.message 
        });
    }
};

module.exports = { getAll, byId, create, update, remove };