"use strict";

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Approval extends Model {
    static associate(models) {
      Approval.belongsTo(models.User, { foreignKey: "userId", as: "user" });
      Approval.belongsTo(models.Cuti, { foreignKey: "cutiId", as: "cuti" });
    }
  }

  Approval.init(
    {
      id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
      },
      tanggal: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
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
      cutiId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: "cuti",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "SET NULL",
      },
      catatan: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      updatedBy: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "Approval",
      tableName: "approval",
      timestamps: true,
    },
  );

  return Approval;
};
