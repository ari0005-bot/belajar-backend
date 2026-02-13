'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Laporan extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Laporan.init({
    id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: DataTypes.INTEGER
      },
      nama_pelapor: {
        type: DataTypes.STRING(50),
        allowNull: true
      },
      kelas: {
        type: DataTypes.ENUM('ppw', 'ppm', 'psj'),
        allowNull: false
      },
      deskripsi: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      foto_kerusakan: {
        type: DataTypes.STRING(255),
        allowNull: true
      },
      tgl_lapor: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: sequelize.literal('CURRENT_TIMESTAMP')
      },
      status: {
        type: DataTypes.ENUM('menunggu', 'diproses', 'selesai'),
        allowNull: true,
        defaultValue: "menunggu"
      },
      teknisId: {
         type: DataTypes.INTEGER,
         allowNull: true,
         references: {
         model: 'teknisi',
         key: 'id'
        },
      },
       createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
      },
      updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
      }
  }, {
    sequelize,
    modelName: 'Laporan',
    tableName: 'laporan',
    timestamps: true,
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  });
  
  Laporan.associate = function(models) {
    Laporan.belongsTo(models.Teknisi, { 
      foreignKey: 'teknisId',
      as: 'teknisi' 
    });
  };
  
  return Laporan;
};