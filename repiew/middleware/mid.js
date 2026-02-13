const data = require("../models/data.js");

// fungsi
const cekId = (req, res, next) => {
    const id = parseInt(req.params.id);
    const ketemu = data.find((ket) => ket.id === id)
    if (!ketemu) {
    return res.status(404).json({message : "Data tidak ada"})
    }

    next();
};

module.exports = {cekId};