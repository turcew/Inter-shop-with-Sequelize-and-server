const db = require("../db/models");

class ItemController {
  async getItems(req, res, next) {
    try {
      const items = await db.Item.findAll({
        limit: 10,
        order: [["id", "ASC"]],
      });
      res.json(items);
    } catch (error) {
      next(error);
    }
  }

  async getItemById(req, res, next) {
    try {
      const { itemId } = req.params;
      const item = await db.Item.findByPk(itemId);
      if (!item) {
        return res.status(404).json({ error: "Item not found" });
      }
      res.json(item);
    } catch (error) {
      next(error);
    }
  }

  async getItemsAfterId(req, res, next) {
    try {
      const { body } = req;
      const items = await db.Item.findAll({
        where: { id: { [db.Sequelize.Op.gt]: body.number } },
        order: [["id", "ASC"]],
      });
      res.json(items);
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
      const [updated] = await db.Item.update(data, { where: { id } });
      if (!updated) {
        return res.status(404).json({ error: "Item not found" });
      }
      const item = await db.Item.findByPk(id);
      res.json(item);
    } catch (error) {
      next(error);
    }
  }

  async deleteItem(req, res, next) {
    try {
      const { itemId } = req.params;
      const deleted = await db.Item.destroy({ where: { id: itemId } });
      if (!deleted) {
        return res.status(404).json({ error: "Item not found" });
      }
      res.json({ id: Number(itemId) });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = ItemController;
