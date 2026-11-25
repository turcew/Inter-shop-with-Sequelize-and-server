const { Router } = require("express");
const ItemController = require("../controllers/itemController");
const { validateItem } = require("../middleware/validate.mw");

const router = new Router();
const controller = new ItemController();

router
  .route("/")
  .get(controller.getItems)
  .post(validateItem, controller.createItem)
  .put(validateItem, controller.updateItem);

router.get("/after-id", controller.getItemsAfterId);

router
  .route("/:itemId")
  .get(controller.getItemById)
  .delete(controller.deleteItem);

module.exports = router;
