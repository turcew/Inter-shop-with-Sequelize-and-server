const db = require("../db/models");

class ItemCategoryController {
  async getAll(req, res, next) {
    try {
      const data = await db.ItemCategory.findAll({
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
      const { itemCategoryId } = req.params;
      const data = await db.ItemCategory.findByPk(itemCategoryId);
      if (!data)
        return res.status(404).json({ error: "ItemCategory not found" });
      res.json(data);
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const data = await db.ItemCategory.create(req.body);
      res.status(201).json(data);
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const { id, ...body } = req.body;
      const [updated] = await db.ItemCategory.update(body, { where: { id } });
      if (!updated)
        return res.status(404).json({ error: "ItemCategory not found" });
      const data = await db.ItemCategory.findByPk(id);
      res.json(data);
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const { itemCategoryId } = req.params;
      const deleted = await db.ItemCategory.destroy({
        where: { id: itemCategoryId },
      });
      if (!deleted)
        return res.status(404).json({ error: "ItemCategory not found" });
      res.json({ id: Number(itemCategoryId) });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = ItemCategoryController;
