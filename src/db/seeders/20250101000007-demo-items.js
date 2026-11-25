"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "items",
      [
        { id: 1, categ_id: 6, type_id: 1, model_id: 1, price: 1199.00, store_id: 1, amount: 25, createdAt: new Date(), updatedAt: new Date() },
        { id: 2, categ_id: 6, type_id: 1, model_id: 2, price: 1299.00, store_id: 5, amount: 18, createdAt: new Date(), updatedAt: new Date() },
        { id: 3, categ_id: 10, type_id: 1, model_id: 3, price: 499.00, store_id: 1, amount: 40, createdAt: new Date(), updatedAt: new Date() },
        { id: 4, categ_id: 3, type_id: 3, model_id: 4, price: 150.00, store_id: 6, amount: 60, createdAt: new Date(), updatedAt: new Date() },
        { id: 5, categ_id: 3, type_id: 3, model_id: 5, price: 180.00, store_id: 6, amount: 45, createdAt: new Date(), updatedAt: new Date() },
        { id: 6, categ_id: 5, type_id: 2, model_id: 6, price: 1299.00, store_id: 5, amount: 12, createdAt: new Date(), updatedAt: new Date() },
        { id: 7, categ_id: 5, type_id: 2, model_id: 7, price: 1399.00, store_id: 5, amount: 10, createdAt: new Date(), updatedAt: new Date() },
        { id: 8, categ_id: 5, type_id: 2, model_id: 8, price: 1599.00, store_id: 1, amount: 8, createdAt: new Date(), updatedAt: new Date() },
        { id: 9, categ_id: 5, type_id: 2, model_id: 9, price: 999.00, store_id: 9, amount: 15, createdAt: new Date(), updatedAt: new Date() },
        { id: 10, categ_id: 6, type_id: 1, model_id: 10, price: 999.00, store_id: 5, amount: 22, createdAt: new Date(), updatedAt: new Date() },
      ],
      {},
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("items", null, {});
  },
};
