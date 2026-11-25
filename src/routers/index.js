const { Router } = require("express");

const brandRouter = require("./brandRouter");
const customerRouter = require("./customerRouter");
const itemRouter = require("./itemRouter");
const itemCategoryRouter = require("./itemCategoryRouter");
const itemTypeRouter = require("./itemTypeRouter");
const storeRouter = require("./storeRouter");
const modelRouter = require("./modelRouter");
const orderRouter = require("./orderRouter");

const router = new Router();

router.use("/brands", brandRouter);
router.use("/customers", customerRouter);
router.use("/items", itemRouter);
router.use("/item-categories", itemCategoryRouter);
router.use("/item-types", itemTypeRouter);
router.use("/stores", storeRouter);
router.use("/models", modelRouter);
router.use("/orders", orderRouter);

module.exports = router;
