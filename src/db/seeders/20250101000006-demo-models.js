"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "models",
      [
        { id: 1, title: "iPhone 15 Pro", brand_id: 1, description: "Flagship smartphone with advanced camera system", createdAt: new Date(), updatedAt: new Date() },
        { id: 2, title: "Galaxy S24 Ultra", brand_id: 2, description: "Premium Android smartphone with S Pen support", createdAt: new Date(), updatedAt: new Date() },
        { id: 3, title: "PlayStation 5", brand_id: 3, description: "Next-generation gaming console", createdAt: new Date(), updatedAt: new Date() },
        { id: 4, title: "Air Max 270", brand_id: 4, description: "Lifestyle sneakers with visible Air cushioning", createdAt: new Date(), updatedAt: new Date() },
        { id: 5, title: "Ultraboost 22", brand_id: 5, description: "High-performance running shoes with Boost midsole", createdAt: new Date(), updatedAt: new Date() },
        { id: 6, title: "XPS 13", brand_id: 6, description: "Premium ultrabook with InfinityEdge display", createdAt: new Date(), updatedAt: new Date() },
        { id: 7, title: "Spectre x360", brand_id: 7, description: "Convertible laptop with OLED touchscreen", createdAt: new Date(), updatedAt: new Date() },
        { id: 8, title: "ThinkPad X1 Carbon", brand_id: 8, description: "Business ultrabook known for durability", createdAt: new Date(), updatedAt: new Date() },
        { id: 9, title: "Surface Laptop 5", brand_id: 9, description: "Elegant Windows laptop with touchscreen", createdAt: new Date(), updatedAt: new Date() },
        { id: 10, title: "Pixel 8 Pro", brand_id: 10, description: "Google flagship phone with advanced AI features", createdAt: new Date(), updatedAt: new Date() },
      ],
      {},
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("models", null, {});
  },
};
