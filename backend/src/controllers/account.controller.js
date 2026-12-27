const accountModel = require("../models/account.model");

async function createAccount(req, res) {
  try {
    const { accountType } = req.body || {};

    if (!accountType) {
      return res.status(400).json({
        message: "Account type is required",
      });
    }

    // Check whether the user already has an account
    const existingAccount = await accountModel.findOne({
      user: req.user._id,
    });

    if (existingAccount) {
      return res.status(400).json({
        message: "Account already exists",
      });
    }

    // Generate account number
    const accountNumber =
      accountModel.generateAccountNumber();

    // Create bank account
    const account = await accountModel.create({
      accountNumber,
      user: req.user._id,
      accountType,
      balance: 0,
    });

    return res.status(201).json({
      message: "Bank account created successfully",
      account,
    });
  } catch (error) {
    console.error("Create account error:", error);

    return res.status(500).json({
      message: "Failed to create bank account",
      error: error.message,
    });
  }
}

async function getAccountDetails(req, res) {
  try {
    const account = await accountModel.findOne({
      user: req.user._id,
    });

    if (!account) {
      return res.status(404).json({
        message: "Account not found",
      });
    }

    return res.status(200).json({
      message: "Account details fetched successfully",
      account,
    });
  } catch (error) {
    console.error("Get account error:", error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
}

module.exports = {
  createAccount,
  getAccountDetails,
};