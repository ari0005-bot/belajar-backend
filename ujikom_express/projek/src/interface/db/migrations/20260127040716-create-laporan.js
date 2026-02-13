'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('laporan', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      nama_pelapor: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      kelas: {
        type: Sequelize.ENUM('ppw', 'ppm', 'psj'),
        allowNull: false
      },
      deskripsi: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      foto_kerusakan: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      tgl_lapor: {
      type: Sequelize.DATE,
      allowNull: true,
      defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      status: {
        type: Sequelize.ENUM('menunggu', 'diproses', 'selesai'),
        allowNull: true,
        defaultValue: "menunggu"
      },
      teknisId: {
        type: Sequelize.INTEGER,
         type: Sequelize.INTEGER,
         allowNull: true,
         references: {
         model: 'teknisi',
         key: 'id'
        },
      },
       createdAt: {
      type: Sequelize.DATE,
      allowNull: true,
      defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updatedAt: {
      type: Sequelize.DATE,
      allowNull: true,
      defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('laporan');
  }
};