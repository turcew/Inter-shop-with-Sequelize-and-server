const http = require("http");

require("dotenv").config();

const db = require("./src/db/models");
const app = require("./src/app");

const HOST_NAME = process.env.HOST;
const PORT = process.env.PORT;
const server = http.createServer(app);

async function start() {
  try {
    await db.sequelize.authenticate();
    console.log("Соединение с БД было успешно установлено");
  } catch (e) {
    console.log("Невозможно выполнить подключение к БД: ", e.message);
  }
}

start();

server.listen(PORT, HOST_NAME, () => {
  console.log(`Server running at http://${HOST_NAME}:${PORT}`);
});
