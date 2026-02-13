"use strict";

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Refresh_token extends Model {
    static associate(models) {
      Refresh_token.belongsTo(models.User, { foreignKey: "userId" });
    }
  }

  Refresh_token.init(
    {
      id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "user",
          key: "id",
        },
      },
      token: {
        type: DataTypes.STRING(500),
        allowNull: false,
      },
      expiresAt: {
        type: DataTypes.DATE,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "Refresh_token",
      tableName: "refresh_tokens",
      timestamps: true,
    },
  );

  return Refresh_token;
};
