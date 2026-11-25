const db = require("../db/models");

class BrandController {
  async getBrands(req, res, next) {
    try {
      const brands = await db.Brand.findAll({
        limit: 10,
        order: [["id", "ASC"]],
      });
      res.json(brands);
    } catch (error) {
      next(error);
    }
  }

  async getBrandById(req, res, next) {
    try {
      const { brandId } = req.params;
      const brand = await db.Brand.findByPk(brandId);
      if (!brand) {
        return res.status(404).json({ error: "Brand not found" });
      }
      res.json(brand);
    } catch (error) {
      next(error);
    }
  }

  async getBrandsAfterId(req, res, next) {
    try {
      const { body } = req;
      const brands = await db.Brand.findAll({
        where: {
          id: { [db.Sequelize.Op.gt]: body.number },
        },
        order: [["id", "ASC"]],
      });
      res.json(brands);
    } catch (error) {
      next(error);
    }
  }

  async getBrandsByTitles(req, res, next) {
    try {
      const titles = req.body;
      console.log(titles);
      const brands = await db.Brand.findAll({
        where: {
          title: { [db.Sequelize.Op.in]: Object.values(titles) },
        },
      });
      res.json(brands);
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
      const [updated] = await db.Brand.update(data, {
        where: { id },
        returning: true,
      });
      if (!updated) {
        return res.status(404).json({ error: "Brand not found" });
      }
      const brand = await db.Brand.findByPk(id);
      res.json(brand);
    } catch (error) {
      next(error);
    }
  }

  async deleteBrandsByTitles(req, res, next) {
    try {
      const { titles } = req.body;
      const deleted = await db.Brand.destroy({
        where: {
          title: { [db.Sequelize.Op.in]: titles },
        },
      });
      res.json({ deleted });
    } catch (error) {
      next(error);
    }
  }

  async deleteBrand(req, res, next) {
    try {
      const { brandId } = req.params;
      const deleted = await db.Brand.destroy({ where: { id: brandId } });
      if (!deleted) {
        return res.status(404).json({ error: "Brand not found" });
      }
      res.json({ id: Number(brandId) });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = BrandController;
