"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "item_categories",
      [
        { id: 1, title: "Electronics", description: "Devices and gadgets powered by electricity", createdAt: new Date(), updatedAt: new Date() },
        { id: 2, title: "Clothing", description: "Apparel and wearable items", createdAt: new Date(), updatedAt: new Date() },
        { id: 3, title: "Footwear", description: "Shoes, sneakers and boots", createdAt: new Date(), updatedAt: new Date() },
        { id: 4, title: "Accessories", description: "Additional items that complement main products", createdAt: new Date(), updatedAt: new Date() },
        { id: 5, title: "Computers", description: "Laptops, desktops and related hardware", createdAt: new Date(), updatedAt: new Date() },
        { id: 6, title: "Mobile Phones", description: "Smartphones and feature phones", createdAt: new Date(), updatedAt: new Date() },
        { id: 7, title: "Audio", description: "Headphones, speakers and audio equipment", createdAt: new Date(), updatedAt: new Date() },
        { id: 8, title: "Sports", description: "Equipment and gear for physical activities", createdAt: new Date(), updatedAt: new Date() },
        { id: 9, title: "Home Appliances", description: "Devices used in household environments", createdAt: new Date(), updatedAt: new Date() },
        { id: 10, title: "Gaming", description: "Consoles, games and related accessories", createdAt: new Date(), updatedAt: new Date() },
      ],
      {},
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("item_categories", null, {});
  },
};
