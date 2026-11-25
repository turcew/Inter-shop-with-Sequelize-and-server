"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "item_types",
      [
        { id: 1, title: "Smartphone", description: "Mobile phone with advanced computing capability", createdAt: new Date(), updatedAt: new Date() },
        { id: 2, title: "Laptop", description: "Portable personal computer", createdAt: new Date(), updatedAt: new Date() },
        { id: 3, title: "Sneakers", description: "Casual athletic shoes", createdAt: new Date(), updatedAt: new Date() },
        { id: 4, title: "T-Shirt", description: "Short-sleeved casual top", createdAt: new Date(), updatedAt: new Date() },
        { id: 5, title: "Headphones", description: "Audio listening device worn on the head", createdAt: new Date(), updatedAt: new Date() },
        { id: 6, title: "Smartwatch", description: "Wearable computer in the form of a watch", createdAt: new Date(), updatedAt: new Date() },
        { id: 7, title: "Tablet", description: "Portable touchscreen computer", createdAt: new Date(), updatedAt: new Date() },
        { id: 8, title: "Backpack", description: "Bag or pack carried on the back", createdAt: new Date(), updatedAt: new Date() },
        { id: 9, title: "Monitor", description: "Display screen for computers", createdAt: new Date(), updatedAt: new Date() },
        { id: 10, title: "Keyboard", description: "Input device with keys for typing", createdAt: new Date(), updatedAt: new Date() },
      ],
      {},
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("item_types", null, {});
  },
};
