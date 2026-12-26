const express = require("express");
const cookieParser = require("cookie-parser");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

const authRouter = require("./routes/auth.routes");
const accountRouter = require("./routes/account.routes");
const transactionRoutes = require(
    "./routes/transaction.routes"
);
const app = express();
app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);


// Middleware
app.use(express.json());
app.use(cookieParser());

// Authentication routes
app.use("/api/auth", authRouter);

// Bank account routes
app.use("/api/accounts", accountRouter);
app.use("/api/transactions", transactionRoutes);

// Health check
app.get("/api/health", (req, res) => {
    return res.status(200).json({
        message: "VaultIQ backend is running"
    });
});

module.exports = app;