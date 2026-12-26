const express = require("express");

const accountController = require("../controllers/account.controller");

const authMiddleware = require("../middlewares/auth.middleware");

const router = express.Router();
/**
 * @swagger
 * tags:
 *   name: Accounts
 *   description: Bank account management
 */

/**
 * @swagger
 * /api/accounts/create:
 *   post:
 *     summary: Create a new bank account
 *     tags: [Accounts]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       201:
 *         description: Account created successfully
 *       400:
 *         description: Invalid request
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /api/accounts/balance:
 *   get:
 *     summary: Get account details and current balance
 *     tags: [Accounts]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Account balance fetched successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Account not found
 */

// Create bank account
router.post(
    "/",
    authMiddleware,
    accountController.createAccount
);

// Get logged-in user's account details
router.get(
    "/",
    authMiddleware,
    accountController.getAccountDetails
);

module.exports = router;