'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Teknisi extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Teknisi.init({
    id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: DataTypes.INTEGER,
      },
      nama_teknisi: {
        type: DataTypes.STRING(50),
        allowNull: false
      },
      no_hp: {
        type: DataTypes.STRING(15),
        allowNull: true
      },
      email: {
      type: DataTypes.STRING(100),
      allowNull: true,
      },
      spesialisasi: {
      type: DataTypes.ENUM('umum', 'jaringan', 'programmer'),
      allowNull: true,
      defaultValue: 'umum'
      },
       createdAt: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: sequelize.literal('CURRENT_TIMESTAMP')
      },
      updatedAt: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: sequelize.literal('CURRENT_TIMESTAMP')
      }
  }, {
    sequelize,
    modelName: 'Teknisi',
    tableName: 'teknisi'
  });
  
  Teknisi.associate = function(models) {
    Teknisi.hasMany(models.Laporan, { 
      foreignKey: 'teknisId',
      as: 'laporans' 
    });
  };
  
  return Teknisi;
};