const db = require("../db/models");
const createError = require("http-errors");

class CustomerController {
  async getCustomers(req, res, next) {
    try {
      const { limit, offset } = req.pagination;
      const customers = await db.Customer.findAll({
        attributes: { exclude: ["password"] },
        raw: true,
        limit,
        offset,
        order: [["id", "ASC"]],
      });
      if (customers.length > 0) {
        res.status(200).json(customers);
      } else {
        next(createError(404, "Customers not found"));
      }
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
        return next(createError(404, "Customer not found"));
      }
      res.status(200).json(customer);
    } catch (error) {
      next(error);
    }
  }

  async getCustomersAfterId(req, res, next) {
    try {
      const { number } = req.body;
      if (number === undefined) {
        return next(createError(400, "number is required"));
      }
      const customers = await db.Customer.findAll({
        attributes: { exclude: ["password"] },
        where: {
          id: { [db.Sequelize.Op.gt]: number },
        },
        order: [["id", "ASC"]],
      });
      if (customers.length === 0) {
        return next(createError(404, "Customers not found"));
      }
      res.status(200).json(customers);
    } catch (error) {
      next(error);
    }
  }

  async getCustomersByNames(req, res, next) {
    try {
      const names = Object.values(req.body || {});
      if (!names.length) {
        return next(createError(400, "At least one name is required"));
      }
      const customers = await db.Customer.findAll({
        attributes: { exclude: ["password"] },
        where: {
          name: { [db.Sequelize.Op.in]: names },
        },
      });
      if (customers.length === 0) {
        return next(createError(404, "Customers not found"));
      }
      res.status(200).json(customers);
    } catch (error) {
      next(error);
    }
  }

  async createCustomer(req, res, next) {
    const t = await db.sequelize.transaction();
    try {
      const customer = await db.Customer.create(req.body, {
        transaction: t,
      });
      await t.commit();
      const { password, ...safe } = customer.toJSON();
      res.status(201).json(safe);
    } catch (error) {
      await t.rollback();
      next(error);
    }
  }

  async updateCustomer(req, res, next) {
    try {
      const { id, ...data } = req.body;
      if (!id) {
        return next(createError(400, "id is required"));
      }
      const [updated] = await db.Customer.update(data, {
        where: { id },
      });
      if (!updated) {
        return next(createError(404, "Customer not found"));
      }
      const customer = await db.Customer.findByPk(id, {
        attributes: { exclude: ["password"] },
      });
      res.status(200).json(customer);
    } catch (error) {
      next(error);
    }
  }

  async deleteCustomersByEmails(req, res, next) {
    try {
      const { emails } = req.body;
      if (!Array.isArray(emails) || !emails.length) {
        return next(createError(400, "emails array is required"));
      }
      const deleted = await db.Customer.destroy({
        where: {
          email: { [db.Sequelize.Op.in]: emails },
        },
      });
      res.status(200).json({ deleted });
    } catch (error) {
      next(error);
    }
  }

  async deleteCustomer(req, res, next) {
    try {
      const { customerId } = req.params;
      const deleted = await db.Customer.destroy({ where: { id: customerId } });
      if (!deleted) {
        return next(createError(404, "Customer not found"));
      }
      res.status(200).json({ id: Number(customerId) });
    } catch (error) {
      next(error);
    }
  }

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
      res.status(200).json(result[0] || null);
    } catch (error) {
      next(error);
    }
  }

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
      res.status(200).json(result[0] || null);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = CustomerController;
