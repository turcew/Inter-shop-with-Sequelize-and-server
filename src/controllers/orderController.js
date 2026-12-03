const db = require("../db/models");
const createError = require("http-errors");

class OrderController {
  async getAll(req, res, next) {
    try {
      const data = await db.Order.findAll({
        limit: 10,
        order: [["id", "ASC"]],
      });
      res.status(200).json(data);
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const { orderId } = req.params;
      const data = await db.Order.findByPk(orderId);
      if (!data) {
        return next(createError(404, "Order not found"));
      }
      res.status(200).json(data);
    } catch (error) {
      next(error);
    }
  }

  async getOrdersAfterId(req, res, next) {
    try {
      const { number } = req.body;
      if (number === undefined) {
        return next(createError(400, "number is required"));
      }
      const data = await db.Order.findAll({
        where: {
          id: { [db.Sequelize.Op.gt]: number },
        },
        order: [["id", "ASC"]],
      });
      res.status(200).json(data);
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
      if (!id) {
        return next(createError(400, "id is required"));
      }
      const [updated] = await db.Order.update(body, { where: { id } });
      if (!updated) {
        return next(createError(404, "Order not found"));
      }
      const data = await db.Order.findByPk(id);
      res.status(200).json(data);
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const { orderId } = req.params;
      const deleted = await db.Order.destroy({ where: { id: orderId } });
      if (!deleted) {
        return next(createError(404, "Order not found"));
      }
      res.status(200).json({ id: Number(orderId) });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = OrderController;
