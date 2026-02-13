'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('teknisi', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      nama_teknisi: {
        type: Sequelize.STRING(50),
        allowNull: false
      },
      no_hp: {
        type: Sequelize.STRING(15),
        allowNull: true
      },
      email: {
      type: Sequelize.STRING(100),
      allowNull: true,
      },
      spesialisasi: {
      type: Sequelize.ENUM('umum', 'jaringan', 'programmer'),
      allowNull: true,
      defaultValue: 'umum'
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
    await queryInterface.dropTable('teknisi');
  }
};