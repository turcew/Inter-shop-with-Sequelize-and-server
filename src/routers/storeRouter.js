const { Router } = require("express");
const StoreController = require("../controllers/storeController");
const { validateStore } = require("../middleware/validate.mw");

const router = new Router();
const controller = new StoreController();

router
  .route("/")
  .get(controller.getAll)
  .post(validateStore, controller.create)
  .put(validateStore, controller.update);

router.get("/after-id", controller.getStoresAfterId);
router.get("/by-titles", controller.getStoresByTitles);
router.post("/delete-by-titles", controller.deleteStoresByTitles);

router.route("/:storeId").get(controller.getById).delete(controller.delete);

module.exports = router;
