const db = require("../db/models");
const createError = require("http-errors");

class ItemTypeController {
  async getAll(req, res, next) {
    try {
      const data = await db.ItemType.findAll({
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
      const { itemTypeId } = req.params;
      const data = await db.ItemType.findByPk(itemTypeId);
      if (!data) {
        return next(createError(404, "ItemType not found"));
      }
      res.status(200).json(data);
    } catch (error) {
      next(error);
    }
  }

  async getItemTypesAfterId(req, res, next) {
    try {
      const { number } = req.body;
      if (number === undefined) {
        return next(createError(400, "number is required"));
      }
      const data = await db.ItemType.findAll({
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

  async getItemTypesByTitles(req, res, next) {
    try {
      const titles = Object.values(req.body || {});
      if (!titles.length) {
        return next(createError(400, "At least one title is required"));
      }
      const data = await db.ItemType.findAll({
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
      const data = await db.ItemType.create(req.body);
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
      const [updated] = await db.ItemType.update(body, { where: { id } });
      if (!updated) {
        return next(createError(404, "ItemType not found"));
      }
      const data = await db.ItemType.findByPk(id);
      res.status(200).json(data);
    } catch (error) {
      next(error);
    }
  }

  async deleteItemTypesByTitles(req, res, next) {
    try {
      const { titles } = req.body;
      if (!Array.isArray(titles) || !titles.length) {
        return next(createError(400, "titles array is required"));
      }
      const deleted = await db.ItemType.destroy({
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
      const { itemTypeId } = req.params;
      const deleted = await db.ItemType.destroy({ where: { id: itemTypeId } });
      if (!deleted) {
        return next(createError(404, "ItemType not found"));
      }
      res.status(200).json({ id: Number(itemTypeId) });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = ItemTypeController;
