const db = require("../db/models");

class ModelController {
  async getAll(req, res, next) {
    try {
      const data = await db.Model.findAll({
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
      const { modelId } = req.params;
      const data = await db.Model.findByPk(modelId);
      if (!data) return res.status(404).json({ error: "Model not found" });
      res.json(data);
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const data = await db.Model.create(req.body);
      res.status(201).json(data);
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const { id, ...body } = req.body;
      const [updated] = await db.Model.update(body, { where: { id } });
      if (!updated) return res.status(404).json({ error: "Model not found" });
      const data = await db.Model.findByPk(id);
      res.json(data);
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const { modelId } = req.params;
      const deleted = await db.Model.destroy({ where: { id: modelId } });
      if (!deleted) return res.status(404).json({ error: "Model not found" });
      res.json({ id: Number(modelId) });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = ModelController;
