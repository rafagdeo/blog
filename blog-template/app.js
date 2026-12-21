require("dotenv").config();
const path = require("node:path");
const express = require("express");
const cors = require("cors");
const app = express();
const router = require("./src/router/user");
const routerCategory = require("./src/router/articles");

const PORTA = process.env.PORT;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use("/storage/library", express.static(path.join(__dirname, "src", "storage", "library")));
app.use(router);
app.use(routerCategory);

app.use((error, req, res, next) => {
  console.error(error);
  if (res.headersSent) return next(error);
  const status = error.name === "MulterError"
    ? (error.code === "LIMIT_FILE_SIZE" ? 413 : 400)
    : (error.status || 500);

  res.status(status).json({
    status,
    message: status >= 500 ? "Erro interno do servidor" : error.message,
  });
});

app.listen(PORTA, () => {
  console.log(`Aberto na porta http://localhost:${PORTA}`);
});
