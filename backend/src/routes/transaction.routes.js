const express = require("express");

const transactionController = require(
    "../controllers/transaction.controller"
);

const authMiddleware = require(
    "../middlewares/auth.middleware"
);

const router = express.Router();
/**
 * @swagger
 * tags:
 *   name: Transactions
 *   description: Deposit, withdrawal, transfer and transaction history
 */

/**
 * @swagger
 * /api/transactions/deposit:
 *   post:
 *     summary: Deposit money into an account
 *     tags: [Transactions]
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               accountNumber:
 *                 type: string
 *                 example: "1234567890"
 *               amount:
 *                 type: integer
 *                 example: 500
 *     responses:
 *       200:
 *         description: Money deposited successfully
 *       400:
 *         description: Invalid amount or account number
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Account not found
 *       500:
 *         description: Deposit failed
 */

/**
 * @swagger
 * /api/transactions/withdraw:
 *   post:
 *     summary: Withdraw money from an account
 *     tags: [Transactions]
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               accountNumber:
 *                 type: string
 *                 example: "1234567890"
 *               amount:
 *                 type: integer
 *                 example: 200
 *     responses:
 *       200:
 *         description: Money withdrawn successfully
 *       400:
 *         description: Invalid amount or insufficient balance
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Account not found
 *       500:
 *         description: Withdrawal failed
 */

/**
 * @swagger
 * /api/transactions/transfer:
 *   post:
 *     summary: Transfer money between bank accounts
 *     tags: [Transactions]
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               senderAccountNumber:
 *                 type: string
 *                 example: "1234567890"
 *               receiverAccountNumber:
 *                 type: string
 *                 example: "0987654321"
 *               amount:
 *                 type: integer
 *                 example: 100
 *     responses:
 *       200:
 *         description: Money transferred successfully
 *       400:
 *         description: Invalid request or insufficient balance
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Sender or receiver account not found
 *       500:
 *         description: Transfer failed
 */

/**
 * @swagger
 * /api/transactions/history:
 *   get:
 *     summary: Get transaction history
 *     tags: [Transactions]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Transaction history fetched successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Account not found
 *       500:
 *         description: Failed to fetch transaction history
 */

// Deposit money
router.post(
    "/deposit",
    authMiddleware,
    transactionController.depositMoney
);

// Withdraw money
router.post(
    "/withdraw",
    authMiddleware,
    transactionController.withdrawMoney
);

// Transfer money
router.post(
    "/transfer",
    authMiddleware,
    transactionController.transferMoney
);

// Get transaction history
router.get(
    "/history",
    authMiddleware,
    transactionController.getTransactionHistory
);

module.exports = router;