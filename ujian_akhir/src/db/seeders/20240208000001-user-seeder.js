"use strict";
const bcrypt = require("bcryptjs");

module.exports = {
  async up(queryInterface, Sequelize) {
    const hash = await bcrypt.hash("admin123", 10);

    await queryInterface.bulkInsert("user", [
      {
        nama: "Administrator",
        username: "admin",
        email: "admin@gmail.com",
        password: hash,
        role: "admin",
        profil: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("user", null, {});
  },
};
