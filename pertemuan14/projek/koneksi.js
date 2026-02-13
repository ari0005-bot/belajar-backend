const { Sequelize } = require('sequelize');

// susunan koneksi
// namadb,username
const sequelize = new Sequelize("ORM_sequelize", "ari", "12345", {
    host: "localhost",
    dialect: "mysql"
});

module.exports = sequelize;