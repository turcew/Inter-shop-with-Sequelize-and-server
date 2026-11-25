const { Router } = require("express");
const ModelController = require("../controllers/modelController");
const { validateModel } = require("../middleware/validate.mw");

const router = new Router();
const controller = new ModelController();

router
  .route("/")
  .get(controller.getAll)
  .post(validateModel, controller.create)
  .put(validateModel, controller.update);

router
  .route("/:modelId")
  .get(controller.getById)
  .delete(controller.delete);

module.exports = router;
