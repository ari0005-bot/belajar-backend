"use strict";

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Cuti extends Model {
    static associate(models) {
      Cuti.belongsTo(models.User, { foreignKey: "userId", as: "user" });
      Cuti.hasMany(models.Approval, { foreignKey: "cutiId", as: "approvals" });
    }
  }

  Cuti.init(
    {
      id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
      },
      tgl_mulai: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      tgl_selesai: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      alasan: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      status: {
        type: DataTypes.ENUM("pending", "disetujui", "ditolak"),
        defaultValue: "pending",
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: "user",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "SET NULL",
      },
    },
    {
      sequelize,
      modelName: "Cuti",
      tableName: "cuti",
      timestamps: true,
    },
  );

  return Cuti;
};
