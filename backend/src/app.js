const express = require("express");
const cookieParser = require("cookie-parser");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");
const cors = require("cors");

const authRouter = require("./routes/auth.routes");
const accountRouter = require("./routes/account.routes");
const transactionRoutes = require("./routes/transaction.routes");

const app = express();

// CORS - Allow local and deployed frontend
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://vaultiq-frontend-ten.vercel.app",
    ],
    credentials: true,
  })
);

// Middleware
app.use(express.json());
app.use(cookieParser());

// Root route
app.get("/", (req, res) => {
  res.send("VaultIQ backend is running");
});

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    message: "VaultIQ backend is running",
  });
});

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

module.exports = app;