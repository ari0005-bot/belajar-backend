'use strict';

const jurusan = require('../models/jurusan');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    
      // Add seed commands here.
     
      Example:
      await queryInterface.bulkInsert('peserta', [
        {
          nama_peserta: "Budi",
          email: "budi@gmail.com",
          status: "active",
          jurusanId : 1,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          nama_peserta: "Karyono",
          email: "karyono@gmail.com",
          status: "inactive",
          jurusanId : 2,
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ], 
      {});
    
  },

  async down (queryInterface, Sequelize) {
    
    //  * Add commands to revert seed here.
    //  *
    //  * Example:
      await queryInterface.bulkDelete('peserta', null, {});
     
  }
};
