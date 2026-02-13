'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    
    //  * Add seed commands here.
    //  *
      // Example:
     await queryInterface.bulkInsert('teknisi', [{
       nama_teknisi: 'Adam Zakiri',
       no_hp: '085789517092',
       email: 'adamrz@gmail.com',
       spesialisasi: 'programmer',
       createdAt: new Date(),
       updatedAt: new Date
     }], {});
    
  },

  async down (queryInterface, Sequelize) {
    
    //  * Add commands to revert seed here.
    //  *
    //  * Example:
     await queryInterface.bulkDelete('teknisi', null, {});
     
  }
};
