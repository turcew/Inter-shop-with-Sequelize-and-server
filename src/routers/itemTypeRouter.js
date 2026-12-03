const { Router } = require("express");
const ItemTypeController = require("../controllers/itemTypeController");
const { validateItemType } = require("../middleware/validate.mw");

const router = new Router();
const controller = new ItemTypeController();

router
  .route("/")
  .get(controller.getAll)
  .post(validateItemType, controller.create)
  .put(validateItemType, controller.update);

router.get("/after-id", controller.getItemTypesAfterId);
router.get("/by-titles", controller.getItemTypesByTitles);
router.post("/delete-by-titles", controller.deleteItemTypesByTitles);

router.route("/:itemTypeId").get(controller.getById).delete(controller.delete);

module.exports = router;
