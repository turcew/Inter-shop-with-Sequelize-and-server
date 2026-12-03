const { Router } = require("express");
const ItemCategoryController = require("../controllers/itemCategoryController");
const { validateItemCategory } = require("../middleware/validate.mw");

const router = new Router();
const controller = new ItemCategoryController();

router
  .route("/")
  .get(controller.getAll)
  .post(validateItemCategory, controller.create)
  .put(validateItemCategory, controller.update);

router.get("/after-id", controller.getItemCategoriesAfterId);
router.get("/by-titles", controller.getItemCategoriesByTitles);
router.post("/delete-by-titles", controller.deleteItemCategoriesByTitles);

router
  .route("/:itemCategoryId")
  .get(controller.getById)
  .delete(controller.delete);

module.exports = router;
