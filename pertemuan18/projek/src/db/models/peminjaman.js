'use strict';
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Peminjaman extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Peminjaman.belongsTo(models.Alat, {
    foreignKey: "alatId",
    as: "alat",
  });
    }
  }
  Peminjaman.init(
    {
      alatId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
      model: 'alat',
      key: 'id'
     }
     },
      tgl_pinjam: {
        type: DataTypes.DATE,
      },
      tgl_kembali: {
        type: DataTypes.DATE,
      },
      status: {
        type: DataTypes.ENUM("dipinjam", "dikembalikan", "hilang"),
      },
      keperluan: {
        type: DataTypes.TEXT,
      },
      kondisi_terbaru: {
      type: DataTypes.ENUM("baik", "rusak ringan", "rusak berat"),
     },
      foto_pinjam: {
        type: DataTypes.STRING,
      },
      foto_kembali: {
        type: DataTypes.STRING,
      },
    },
    {
      sequelize,
      modelName: "Peminjaman",
      tableName: "peminjaman",
    },
  );
  return Peminjaman;
};