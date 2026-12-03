const { Router } = require("express");
const OrderController = require("../controllers/orderController");
const { validateOrder } = require("../middleware/validate.mw");

const router = new Router();
const controller = new OrderController();

router
  .route("/")
  .get(controller.getAll)
  .post(validateOrder, controller.create)
  .put(validateOrder, controller.update);

router.get("/after-id", controller.getOrdersAfterId);

router.route("/:orderId").get(controller.getById).delete(controller.delete);

module.exports = router;
