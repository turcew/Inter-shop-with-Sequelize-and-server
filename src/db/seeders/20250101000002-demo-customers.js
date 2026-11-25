"use strict";
const bcrypt = require("bcrypt");

module.exports = {
  async up(queryInterface, Sequelize) {
    const hash = bcrypt.hashSync("password123", 8);
    await queryInterface.bulkInsert(
      "customers",
      [
        { id: 1, name: "John Smith", email: "john.smith@email.com", password: hash, createdAt: new Date(), updatedAt: new Date() },
        { id: 2, name: "Emily Johnson", email: "emily.johnson@email.com", password: hash, createdAt: new Date(), updatedAt: new Date() },
        { id: 3, name: "Michael Brown", email: "michael.brown@email.com", password: hash, createdAt: new Date(), updatedAt: new Date() },
        { id: 4, name: "Sarah Davis", email: "sarah.davis@email.com", password: hash, createdAt: new Date(), updatedAt: new Date() },
        { id: 5, name: "David Wilson", email: "david.wilson@email.com", password: hash, createdAt: new Date(), updatedAt: new Date() },
        { id: 6, name: "Jessica Martinez", email: "jessica.martinez@email.com", password: hash, createdAt: new Date(), updatedAt: new Date() },
        { id: 7, name: "Chris Taylor", email: "chris.taylor@email.com", password: hash, createdAt: new Date(), updatedAt: new Date() },
        { id: 8, name: "Amanda Anderson", email: "amanda.anderson@email.com", password: hash, createdAt: new Date(), updatedAt: new Date() },
        { id: 9, name: "James Thomas", email: "james.thomas@email.com", password: hash, createdAt: new Date(), updatedAt: new Date() },
        { id: 10, name: "Laura Jackson", email: "laura.jackson@email.com", password: hash, createdAt: new Date(), updatedAt: new Date() },
      ],
      {},
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("customers", null, {});
  },
};
