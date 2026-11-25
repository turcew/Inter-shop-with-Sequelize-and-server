require("dotenv").config();

const express = require("express");
const cors = require("cors");

const {
  validationErrorHandler,
  errorHandler,
} = require("./middleware/errorHandlers");

const router = require("./routers/index");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", router);

app.use(validationErrorHandler, errorHandler);

module.exports = app;
