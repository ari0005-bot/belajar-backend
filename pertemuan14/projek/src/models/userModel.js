// ini peraktek bagaimana cara bikin tabel lewat ORM
// dengan konsep code first
// artinya bikin tabel tidak lewat phpMyadmin
// tapi lewat sintaks javascript

// sekarang praktek bikin tabel di ORM sequelize
const {DataTypes} = require("sequelize")
//masukin file konfig database
const sequelize = require("../../koneksi.js");
// masukin sequelize nya untuk mendifine tabel yang kita mau buat

const User = sequelize.define('data',{
    id: {
    type: DataTypes.INTEGER,
    //   ini untuk
    autoIncrement: true,
    // ini untuk
    primaryKey: true,
    allowNull: false,
    },
    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
      // allowNull itu default nya adalah true
    },
    tambahan: {
      type: DataTypes.STRING,
    },
    lastName: {
      type: DataTypes.STRING,
    },

  },
  {
   tableName: "dosen"
  }
);

  //  sync() itu akan membuat tabel baru, jika  belum ada

  // kalau mau ada kolom tambahan maka di sync nya di tambahkan {alter: true}
  sequelize.sync({alter: true});
  // {force: true}
  // itu ksys kits ngehapus tabel yang udah pernah dibuat, lalu dibikikan ulang beserta fieldnya
  module.exports = User;