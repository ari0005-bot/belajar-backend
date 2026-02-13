"use strict";

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Karyawan extends Model {
    static associate(models) {
      Karyawan.belongsTo(models.User, { foreignKey: "userId", as: "user" });
    }
  }

  Karyawan.init(
    {
      id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
      },
      nama_karyawan: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      username: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      jabatan: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      alamat: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "Karyawan",
      tableName: "karyawan",
      timestamps: true,
    },
  );

  return Karyawan;
};
