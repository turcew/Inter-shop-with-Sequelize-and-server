const db = require("../db/models");

class StoreController {
  async getAll(req, res, next) {
    try {
      const data = await db.Store.findAll({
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
      const { storeId } = req.params;
      const data = await db.Store.findByPk(storeId);
      if (!data) return res.status(404).json({ error: "Store not found" });
      res.json(data);
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const data = await db.Store.create(req.body);
      res.status(201).json(data);
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const { id, ...body } = req.body;
      const [updated] = await db.Store.update(body, { where: { id } });
      if (!updated) return res.status(404).json({ error: "Store not found" });
      const data = await db.Store.findByPk(id);
      res.json(data);
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const { storeId } = req.params;
      const deleted = await db.Store.destroy({ where: { id: storeId } });
      if (!deleted) return res.status(404).json({ error: "Store not found" });
      res.json({ id: Number(storeId) });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = StoreController;
