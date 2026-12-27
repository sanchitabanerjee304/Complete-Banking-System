const express = require("express");
const cookieParser = require("cookie-parser");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");
const cors = require("cors");

const authRouter = require("./routes/auth.routes");
const accountRouter = require("./routes/account.routes");
const transactionRoutes = require("./routes/transaction.routes");

const app = express();

// CORS
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Middleware
app.use(express.json());
app.use(cookieParser());

// Swagger documentation
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);

// Authentication routes
app.use("/api/auth", authRouter);

// Bank account routes
app.use("/api/accounts", accountRouter);

// Transaction routes
app.use("/api/transactions", transactionRoutes);

// Health check
app.get("/api/health", (req, res) => {
  return res.status(200).json({
    message: "VaultIQ backend is running",
  });
});

module.exports = app;