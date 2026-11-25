"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Model_ extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // associations intentionally left empty
      Model_.belongsTo(models.Brand, {
        foreignKey: "brand_id",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
      Model_.hasMany(models.Item, {
        foreignKey: "model_id",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
    }
  }
  Model_.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      title: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true,
      },
      brand_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      createdAt: { type: DataTypes.DATE, allowNull: true },
      updatedAt: { type: DataTypes.DATE, allowNull: true },
    },
    {
      sequelize,
      modelName: "Model",
      tableName: "models",
    },
  );
  return Model_;
};
