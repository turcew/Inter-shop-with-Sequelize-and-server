"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "orders",
      [
        { id: 1, code: 1001, date: "2025-01-15", customer_id: 1, amount: 1299, paid: true, createdAt: new Date(), updatedAt: new Date() },
        { id: 2, code: 1002, date: "2025-01-18", customer_id: 2, amount: 899, paid: true, createdAt: new Date(), updatedAt: new Date() },
        { id: 3, code: 1003, date: "2025-01-22", customer_id: 3, amount: 2499, paid: false, createdAt: new Date(), updatedAt: new Date() },
        { id: 4, code: 1004, date: "2025-02-01", customer_id: 4, amount: 159, paid: true, createdAt: new Date(), updatedAt: new Date() },
        { id: 5, code: 1005, date: "2025-02-05", customer_id: 5, amount: 179, paid: true, createdAt: new Date(), updatedAt: new Date() },
        { id: 6, code: 1006, date: "2025-02-10", customer_id: 6, amount: 1199, paid: true, createdAt: new Date(), updatedAt: new Date() },
        { id: 7, code: 1007, date: "2025-02-14", customer_id: 7, amount: 999, paid: false, createdAt: new Date(), updatedAt: new Date() },
        { id: 8, code: 1008, date: "2025-02-20", customer_id: 8, amount: 1499, paid: true, createdAt: new Date(), updatedAt: new Date() },
        { id: 9, code: 1009, date: "2025-03-01", customer_id: 9, amount: 1099, paid: true, createdAt: new Date(), updatedAt: new Date() },
        { id: 10, code: 1010, date: "2025-03-05", customer_id: 10, amount: 899, paid: false, createdAt: new Date(), updatedAt: new Date() },
      ],
      {},
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("orders", null, {});
  },
};
