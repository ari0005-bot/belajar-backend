'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    
      // Add seed commands here.
     
      Example:
     await queryInterface.bulkInsert('jurusan', [
      { nama_jurusan: "Peminatan Pemograman WEB" },
      { nama_jurusan: "Peminatan Pemograman MOBILE"},
      { nama_jurusan: "Pemograman Sistem Jaringan"}
    ], 
    {});
    
  },

  async down (queryInterface, Sequelize) {
    
    //  * Add commands to revert seed here.
    //  *
    //  * Example:
     await queryInterface.bulkDelete('jurusan', null, {});
     
  }
};
