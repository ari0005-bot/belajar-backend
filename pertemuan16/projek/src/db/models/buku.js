'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Buku extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Buku.belongsTo(models.Kategori, {
        foreignKey: "kategoriId",
        as: "kategori"
      });

      Buku.belongsTo(models.Penulis, {
        foreignKey: "penulisId",
        as: "penulis"
      })
    }
  }
  Buku.init({
    id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: DataTypes.INTEGER
      },
      judul: {
        type: DataTypes.STRING(100),
        allowNull: false
      },
      jml_halaman: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      ringkasan: {
        type: DataTypes.TEXT,
        allowNull: false
      },
      harga: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      kategoriId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "kategori",
          key: "id"
        }
      },
       penulisId: {
          type: DataTypes.INTEGER,
          allowNull: false,
          references: {
            model: "penulis",
            key: "id"
          }
        },
        createdAt: {
          allowNull: false,
          type: DataTypes.DATE,
          defaultValue: sequelize.literal("CURRENT_TIMESTAMP")
        },
        updatedAt: {
          allowNull: false,
          type: DataTypes.DATE,
          defaultValue: sequelize.literal("CURRENT_TIMESTAMP")
        }
  }, {
    sequelize,
    modelName: 'Buku',
    tableName: 'buku'
  });
  return Buku;
};