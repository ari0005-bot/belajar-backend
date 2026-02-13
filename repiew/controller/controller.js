const data = require("../models/data.js");

// fungsi
const tampilbyId = (req, res) => {
    const id = parseInt(req.params.id);
    const ketemu = data.find((item) => item.id === id);
    return res.status(200).json({data: ketemu});
}

module.exports = tampilbyId;