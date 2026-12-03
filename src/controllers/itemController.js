const db = require("../db/models");
const createError = require("http-errors");

class ItemController {
  async getItems(req, res, next) {
    try {
      const items = await db.Item.findAll({
        limit: 10,
        order: [["id", "ASC"]],
      });
      res.status(200).json(items);
    } catch (error) {
      next(error);
    }
  }

  async getItemById(req, res, next) {
    try {
      const { itemId } = req.params;
      const item = await db.Item.findByPk(itemId);
      if (!item) {
        return next(createError(404, "Item not found"));
      }
      res.status(200).json(item);
    } catch (error) {
      next(error);
    }
  }

  async getItemsAfterId(req, res, next) {
    try {
      const { number } = req.body;
      if (number === undefined) {
        return next(createError(400, "number is required"));
      }
      const items = await db.Item.findAll({
        where: { id: { [db.Sequelize.Op.gt]: number } },
        order: [["id", "ASC"]],
      });
      res.status(200).json(items);
    } catch (error) {
      next(error);
    }
  }

  async createItem(req, res, next) {
    try {
      const item = await db.Item.create(req.body);
      res.status(201).json(item);
    } catch (error) {
      next(error);
    }
  }

  async updateItem(req, res, next) {
    try {
      const { id, ...data } = req.body;
      if (!id) {
        return next(createError(400, "id is required"));
      }
      const [updated] = await db.Item.update(data, { where: { id } });
      if (!updated) {
        return next(createError(404, "Item not found"));
      }
      const item = await db.Item.findByPk(id);
      res.status(200).json(item);
    } catch (error) {
      next(error);
    }
  }

  async deleteItem(req, res, next) {
    try {
      const { itemId } = req.params;
      const deleted = await db.Item.destroy({ where: { id: itemId } });
      if (!deleted) {
        return next(createError(404, "Item not found"));
      }
      res.status(200).json({ id: Number(itemId) });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = ItemController;
