"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Item extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Item.belongsTo(models.ItemCategory, {
        foreignKey: "categ_id",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
      Item.belongsTo(models.Model, {
        foreignKey: "model_id",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
      Item.belongsTo(models.ItemType, {
        foreignKey: "type_id",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
      Item.belongsTo(models.Store, {
        foreignKey: "store_id",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
      Item.belongsToMany(models.Order, { through: models.ItemOrder });
    }
  }
  Item.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      categ_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      type_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      model_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      store_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      amount: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      createdAt: { type: DataTypes.DATE, allowNull: true },
      updatedAt: { type: DataTypes.DATE, allowNull: true },
    },
    {
      sequelize,
      modelName: "Item",
      tableName: "items",
    },
  );
  return Item;
};
