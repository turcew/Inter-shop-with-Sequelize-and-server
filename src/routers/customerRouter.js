const { Router } = require("express");

const CustomerController = require("../controllers/customerController");
const { validateCustomer } = require("../middleware/validate.mw");
const { paginate } = require("../middleware");

const router = new Router();
const controller = new CustomerController();

router
  .route("/")
  .get(paginate.paginateCustomers, controller.getCustomers)
  .post(validateCustomer, controller.createCustomer)
  .put(validateCustomer, controller.updateCustomer);

router.get("/after-id", controller.getCustomersAfterId);
router.get("/by-names", controller.getCustomersByNames);
router.post("/delete-by-emails", controller.deleteCustomersByEmails);
router.get("/most-orders", controller.getCustomerWithMostOrders);
router.get("/most-expensive-item", controller.getCustomerWithMostExpensiveItem);

router
  .route("/:customerId")
  .get(controller.getCustomerById)
  .delete(controller.deleteCustomer);

module.exports = router;
