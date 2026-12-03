const db = require("../db/models");
const createError = require("http-errors");

class BrandController {
  async getBrands(req, res, next) {
    try {
      const brands = await db.Brand.findAll({
        limit: 10,
        order: [["id", "ASC"]],
      });
      res.status(200).json(brands);
    } catch (error) {
      next(error);
    }
  }

  async getBrandById(req, res, next) {
    try {
      const { brandId } = req.params;
      const brand = await db.Brand.findByPk(brandId);
      if (!brand) {
        return next(createError(404, "Brand not found"));
      }
      res.status(200).json(brand);
    } catch (error) {
      next(error);
    }
  }

  async getBrandsAfterId(req, res, next) {
    try {
      const { number } = req.body;
      if (number === undefined) {
        return next(createError(400, "number is required"));
      }
      const brands = await db.Brand.findAll({
        where: {
          id: { [db.Sequelize.Op.gt]: number },
        },
        order: [["id", "ASC"]],
      });
      res.status(200).json(brands);
    } catch (error) {
      next(error);
    }
  }

  async getBrandsByTitles(req, res, next) {
    try {
      const titles = Object.values(req.body || {});
      if (!titles.length) {
        return next(createError(400, "At least one title is required"));
      }
      const brands = await db.Brand.findAll({
        where: {
          title: { [db.Sequelize.Op.in]: titles },
        },
      });
      res.status(200).json(brands);
    } catch (error) {
      next(error);
    }
  }

  async createBrand(req, res, next) {
    try {
      const brand = await db.Brand.create(req.body);
      res.status(201).json(brand);
    } catch (error) {
      next(error);
    }
  }

  async updateBrand(req, res, next) {
    try {
      const { id, ...data } = req.body;
      if (!id) {
        return next(createError(400, "id is required"));
      }
      const [updated] = await db.Brand.update(data, {
        where: { id },
      });
      if (!updated) {
        return next(createError(404, "Brand not found"));
      }
      const brand = await db.Brand.findByPk(id);
      res.status(200).json(brand);
    } catch (error) {
      next(error);
    }
  }

  async deleteBrandsByTitles(req, res, next) {
    try {
      const { titles } = req.body;
      if (!Array.isArray(titles) || !titles.length) {
        return next(createError(400, "titles array is required"));
      }
      const deleted = await db.Brand.destroy({
        where: {
          title: { [db.Sequelize.Op.in]: titles },
        },
      });
      res.status(200).json({ deleted });
    } catch (error) {
      next(error);
    }
  }

  async deleteBrand(req, res, next) {
    try {
      const { brandId } = req.params;
      const deleted = await db.Brand.destroy({ where: { id: brandId } });
      if (!deleted) {
        return next(createError(404, "Brand not found"));
      }
      res.status(200).json({ id: Number(brandId) });
    } catch (error) {
      next(error);
    }
  }

  async changeImage(req, res, next) {
    const t = await db.sequelize.transaction();
    try {
      if (!req.file) {
        await t.rollback();
        return next(createError(400, "Image file is required"));
      }

      const { filename } = req.file;
      const { brandId } = req.params;

      const [count, updatedRows] = await db.Brand.update(
        {
          logo: filename,
        },
        {
          where: { id: brandId },
          returning: true,
          transaction: t,
        },
      );

      if (count === 0 || !updatedRows || !updatedRows.length) {
        await t.rollback();
        return next(createError(404, "Brand not found"));
      }

      await t.commit();
      const updatedBrand = updatedRows[0];
      res.status(200).json(updatedBrand);
    } catch (error) {
      await t.rollback();
      next(error);
    }
  }
}

module.exports = BrandController;
