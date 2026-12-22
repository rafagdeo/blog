require("dotenv").config();
const path = require("node:path");
const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const openapi = require("./src/docs/openapi");
const app = express();
const router = require("./src/router/user");
const routerCategory = require("./src/router/articles");

const PORTA = process.env.PORT || 3000;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok", message: "API do blog funcionando" });
});

app.get("/api-docs.json", (req, res) => res.json(openapi));
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openapi, {
  swaggerOptions: { validatorUrl: null },
}));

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

if (require.main === module) {
  app.listen(PORTA, () => {
    console.log(`Aberto na porta http://localhost:${PORTA}`);
    console.log(`Swagger: http://localhost:${PORTA}/api-docs/`);
  });
}

module.exports = app;
