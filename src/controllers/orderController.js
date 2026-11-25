const db = require("../db/models");

class OrderController {
  async getAll(req, res, next) {
    try {
      const data = await db.Order.findAll({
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
      const { orderId } = req.params;
      const data = await db.Order.findByPk(orderId);
      if (!data) return res.status(404).json({ error: "Order not found" });
      res.json(data);
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const data = await db.Order.create(req.body);
      res.status(201).json(data);
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const { id, ...body } = req.body;
      const [updated] = await db.Order.update(body, { where: { id } });
      if (!updated) return res.status(404).json({ error: "Order not found" });
      const data = await db.Order.findByPk(id);
      res.json(data);
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const { orderId } = req.params;
      const deleted = await db.Order.destroy({ where: { id: orderId } });
      if (!deleted) return res.status(404).json({ error: "Order not found" });
      res.json({ id: Number(orderId) });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = OrderController;
