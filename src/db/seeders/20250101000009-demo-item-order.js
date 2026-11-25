"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "item_order",
      [
        { item_id: 1, order_id: 1, createdAt: new Date(), updatedAt: new Date() },
        { item_id: 2, order_id: 2, createdAt: new Date(), updatedAt: new Date() },
        { item_id: 3, order_id: 3, createdAt: new Date(), updatedAt: new Date() },
        { item_id: 4, order_id: 4, createdAt: new Date(), updatedAt: new Date() },
        { item_id: 5, order_id: 5, createdAt: new Date(), updatedAt: new Date() },
        { item_id: 6, order_id: 6, createdAt: new Date(), updatedAt: new Date() },
        { item_id: 7, order_id: 7, createdAt: new Date(), updatedAt: new Date() },
        { item_id: 8, order_id: 8, createdAt: new Date(), updatedAt: new Date() },
        { item_id: 9, order_id: 9, createdAt: new Date(), updatedAt: new Date() },
        { item_id: 10, order_id: 10, createdAt: new Date(), updatedAt: new Date() },
      ],
      {},
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("item_order", null, {});
  },
};
