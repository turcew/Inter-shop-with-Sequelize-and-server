const db = require("../db/models");

class CustomerController {
  async getCustomers(req, res, next) {
    try {
      const customers = await db.Customer.findAll({
        attributes: { exclude: ["password"] },
        limit: 10,
        order: [["id", "ASC"]],
      });
      res.json(customers);
    } catch (error) {
      next(error);
    }
  }

  async getCustomerById(req, res, next) {
    try {
      const { customerId } = req.params;
      const customer = await db.Customer.findByPk(customerId, {
        attributes: { exclude: ["password"] },
      });
      if (!customer) {
        return res.status(404).json({ error: "Customer not found" });
      }
      res.json(customer);
    } catch (error) {
      next(error);
    }
  }

  async getCustomersAfterId(req, res, next) {
    try {
      const { body } = req;
      const customers = await db.Customer.findAll({
        attributes: { exclude: ["password"] },
        where: {
          id: { [db.Sequelize.Op.gt]: body.number },
        },
        order: [["id", "ASC"]],
      });
      res.json(customers);
    } catch (error) {
      next(error);
    }
  }

  async getCustomersByNames(req, res, next) {
    try {
      const names = req.body;
      const customers = await db.Customer.findAll({
        attributes: { exclude: ["password"] },
        where: {
          name: { [db.Sequelize.Op.in]: Object.values(names) },
        },
      });
      res.json(customers);
    } catch (error) {
      next(error);
    }
  }

  async createCustomer(req, res, next) {
    try {
      const customer = await db.Customer.create(req.body);
      const { password, ...safe } = customer.toJSON();
      res.status(201).json(safe);
    } catch (error) {
      next(error);
    }
  }

  async updateCustomer(req, res, next) {
    try {
      const { id, ...data } = req.body;
      const [updated] = await db.Customer.update(data, {
        where: { id },
      });
      if (!updated) {
        return res.status(404).json({ error: "Customer not found" });
      }
      const customer = await db.Customer.findByPk(id, {
        attributes: { exclude: ["password"] },
      });
      res.json(customer);
    } catch (error) {
      next(error);
    }
  }

  async deleteCustomersByEmails(req, res, next) {
    try {
      const { emails } = req.body;
      const deleted = await db.Customer.destroy({
        where: {
          email: { [db.Sequelize.Op.in]: emails },
        },
      });
      res.json({ deleted });
    } catch (error) {
      next(error);
    }
  }

  async deleteCustomer(req, res, next) {
    try {
      const { customerId } = req.params;
      const deleted = await db.Customer.destroy({ where: { id: customerId } });
      if (!deleted) {
        return res.status(404).json({ error: "Customer not found" });
      }
      res.json({ id: Number(customerId) });
    } catch (error) {
      next(error);
    }
  }

  // JOIN queries
  // Customer who made the most purchases (most orders)
  async getCustomerWithMostOrders(req, res, next) {
    try {
      const result = await db.Customer.findAll({
        attributes: [
          "id",
          "name",
          [
            db.Sequelize.fn("COUNT", db.Sequelize.col("Orders.id")),
            "orders_count",
          ],
        ],
        include: [
          {
            model: db.Order,
            attributes: [],
          },
        ],
        group: ["Customer.id", "Customer.name"],
        order: [[db.Sequelize.literal("orders_count"), "DESC"]],
        limit: 1,
        subQuery: false,
      });
      res.json(result[0] || null);
    } catch (error) {
      next(error);
    }
  }

  // Customer who bought the most expensive item
  async getCustomerWithMostExpensiveItem(req, res, next) {
    try {
      const result = await db.sequelize.query(
        `
        SELECT c.id, c.name, i.price AS max_price, m.title AS item_model
        FROM customers c
        JOIN orders o ON o.customer_id = c.id
        JOIN item_order io ON io.order_id = o.id
        JOIN items i ON i.id = io.item_id
        JOIN models m ON m.id = i.model_id
        ORDER BY i.price DESC
        LIMIT 1
        `,
        { type: db.Sequelize.QueryTypes.SELECT },
      );
      res.json(result[0] || null);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = CustomerController;
