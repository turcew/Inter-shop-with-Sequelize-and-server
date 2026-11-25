"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "stores",
      [
        { id: 1, title: "Downtown Flagship", description: "Main city center store with full product range", createdAt: new Date(), updatedAt: new Date() },
        { id: 2, title: "Westside Mall", description: "Store located inside the largest shopping mall", createdAt: new Date(), updatedAt: new Date() },
        { id: 3, title: "Airport Branch", description: "Convenient store for travelers at the airport", createdAt: new Date(), updatedAt: new Date() },
        { id: 4, title: "Online Warehouse", description: "Central fulfillment center for online orders", createdAt: new Date(), updatedAt: new Date() },
        { id: 5, title: "Tech Hub", description: "Specialized electronics and gadgets store", createdAt: new Date(), updatedAt: new Date() },
        { id: 6, title: "Sports Center", description: "Focused on sportswear and athletic equipment", createdAt: new Date(), updatedAt: new Date() },
        { id: 7, title: "University Campus", description: "Store serving students and faculty", createdAt: new Date(), updatedAt: new Date() },
        { id: 8, title: "Suburban Outlet", description: "Discount outlet in the residential area", createdAt: new Date(), updatedAt: new Date() },
        { id: 9, title: "City Plaza", description: "Modern retail space in the business district", createdAt: new Date(), updatedAt: new Date() },
        { id: 10, title: "Harbor Point", description: "Waterfront location with premium assortment", createdAt: new Date(), updatedAt: new Date() },
      ],
      {},
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("stores", null, {});
  },
};
