const db = require("../db/models");

class ItemTypeController {
  async getAll(req, res, next) {
    try {
      const data = await db.ItemType.findAll({
        limit: 10,
        order: [["id", "ASC"]],
      });
      res.json(data);
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const { itemTypeId } = req.params;
      const data = await db.ItemType.findByPk(itemTypeId);
      if (!data) return res.status(404).json({ error: "ItemType not found" });
      res.json(data);
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const data = await db.ItemType.create(req.body);
      res.status(201).json(data);
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const { id, ...body } = req.body;
      const [updated] = await db.ItemType.update(body, { where: { id } });
      if (!updated)
        return res.status(404).json({ error: "ItemType not found" });
      const data = await db.ItemType.findByPk(id);
      res.json(data);
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const { itemTypeId } = req.params;
      const deleted = await db.ItemType.destroy({ where: { id: itemTypeId } });
      if (!deleted)
        return res.status(404).json({ error: "ItemType not found" });
      res.json({ id: Number(itemTypeId) });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = ItemTypeController;
