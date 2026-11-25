"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "brands",
      [
        { id: 1, title: "Apple", description: "Consumer electronics and software company", createdAt: new Date(), updatedAt: new Date() },
        { id: 2, title: "Samsung", description: "South Korean multinational electronics corporation", createdAt: new Date(), updatedAt: new Date() },
        { id: 3, title: "Sony", description: "Japanese multinational conglomerate", createdAt: new Date(), updatedAt: new Date() },
        { id: 4, title: "Nike", description: "American athletic footwear and apparel company", createdAt: new Date(), updatedAt: new Date() },
        { id: 5, title: "Adidas", description: "German multinational sportswear manufacturer", createdAt: new Date(), updatedAt: new Date() },
        { id: 6, title: "Dell", description: "American technology company specializing in computers", createdAt: new Date(), updatedAt: new Date() },
        { id: 7, title: "HP", description: "American multinational information technology company", createdAt: new Date(), updatedAt: new Date() },
        { id: 8, title: "Lenovo", description: "Chinese multinational technology company", createdAt: new Date(), updatedAt: new Date() },
        { id: 9, title: "Microsoft", description: "American multinational technology corporation", createdAt: new Date(), updatedAt: new Date() },
        { id: 10, title: "Google", description: "American multinational technology company", createdAt: new Date(), updatedAt: new Date() },
      ],
      {},
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("brands", null, {});
  },
};
