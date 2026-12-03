const { Router } = require("express");

const BrandController = require("../controllers/brandController");
const { validateBrand } = require("../middleware/validate.mw");
const { upload } = require("../middleware");

const router = new Router();
const controller = new BrandController();

router
  .route("/")
  .get(controller.getBrands)
  .post(validateBrand, controller.createBrand)
  .put(validateBrand, controller.updateBrand);

router.get("/after-id", controller.getBrandsAfterId);
router.get("/by-titles", controller.getBrandsByTitles);
router.post("/delete-by-titles", controller.deleteBrandsByTitles);

router
  .route("/:brandId")
  .get(controller.getBrandById)
  .delete(controller.deleteBrand);

router
  .route("/:brandId/images")
  .patch(upload.uploadImages.single("brandImage"), controller.changeImage);

module.exports = router;
