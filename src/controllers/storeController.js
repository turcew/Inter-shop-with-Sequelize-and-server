const db = require("../db/models");
const createError = require("http-errors");

class StoreController {
  async getAll(req, res, next) {
    try {
      const data = await db.Store.findAll({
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
      const { storeId } = req.params;
      const data = await db.Store.findByPk(storeId);
      if (!data) {
        return next(createError(404, "Store not found"));
      }
      res.status(200).json(data);
    } catch (error) {
      next(error);
    }
  }

  async getStoresAfterId(req, res, next) {
    try {
      const { number } = req.body;
      if (number === undefined) {
        return next(createError(400, "number is required"));
      }
      const data = await db.Store.findAll({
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

  async getStoresByTitles(req, res, next) {
    try {
      const titles = Object.values(req.body || {});
      if (!titles.length) {
        return next(createError(400, "At least one title is required"));
      }
      const data = await db.Store.findAll({
        where: {
          title: { [db.Sequelize.Op.in]: titles },
        },
      });
      res.status(200).json(data);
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
      if (!id) {
        return next(createError(400, "id is required"));
      }
      const [updated] = await db.Store.update(body, { where: { id } });
      if (!updated) {
        return next(createError(404, "Store not found"));
      }
      const data = await db.Store.findByPk(id);
      res.status(200).json(data);
    } catch (error) {
      next(error);
    }
  }

  async deleteStoresByTitles(req, res, next) {
    try {
      const { titles } = req.body;
      if (!Array.isArray(titles) || !titles.length) {
        return next(createError(400, "titles array is required"));
      }
      const deleted = await db.Store.destroy({
        where: {
          title: { [db.Sequelize.Op.in]: titles },
        },
      });
      res.status(200).json({ deleted });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const { storeId } = req.params;
      const deleted = await db.Store.destroy({ where: { id: storeId } });
      if (!deleted) {
        return next(createError(404, "Store not found"));
      }
      res.status(200).json({ id: Number(storeId) });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = StoreController;
