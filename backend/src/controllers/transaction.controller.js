const mongoose = require("mongoose");

const accountModel = require("../models/account.model");
const transactionModel = require("../models/transaction.model");

// DEPOSIT MONEY
async function depositMoney(req, res) {
    let session;

    try {
        const { accountNumber, amount } = req.body;

        if (
            !accountNumber ||
            !Number.isSafeInteger(amount) ||
            amount <= 0
        ) {
            return res.status(400).json({
                message: "Enter a valid account number and positive integer amount"
            });
        }

        session = await mongoose.startSession();
        session.startTransaction();

        const account = await accountModel.findOneAndUpdate(
            {
                accountNumber,
                user: req.user._id
            },
            {
                $inc: {
                    balance: amount
                }
            },
            {
                new: true,
                session
            }
        );

        if (!account) {
            await session.abortTransaction();

            return res.status(404).json({
                message: "Account not found"
            });
        }

        const [transaction] = await transactionModel.create(
            [
                {
                    fromAccount: null,
                    toAccount: account._id,
                    amount,
                    type: "DEPOSIT",
                    status: "SUCCESS"
                }
            ],
            { session }
        );

        await session.commitTransaction();

        return res.status(200).json({
            message: "Money deposited successfully",
            accountNumber: account.accountNumber,
            updatedBalance: account.balance,
            transaction
        });

    } catch (error) {
        if (session && session.inTransaction()) {
            await session.abortTransaction();
        }

        console.error("Deposit error:", error);

        return res.status(500).json({
            message: "Deposit failed"
        });

    } finally {
        if (session) {
            await session.endSession();
        }
    }
}


// WITHDRAW MONEY
async function withdrawMoney(req, res) {
    let session;

    try {
        const { accountNumber, amount } = req.body;

        if (
            !accountNumber ||
            !Number.isSafeInteger(amount) ||
            amount <= 0
        ) {
            return res.status(400).json({
                message: "Enter a valid account number and positive integer amount"
            });
        }

        session = await mongoose.startSession();
        session.startTransaction();

        const account = await accountModel.findOneAndUpdate(
            {
                accountNumber,
                user: req.user._id,
                balance: { $gte: amount }
            },
            {
                $inc: {
                    balance: -amount
                }
            },
            {
                new: true,
                session
            }
        );

        if (!account) {
            const existingAccount = await accountModel.findOne({
                accountNumber,
                user: req.user._id
            }).session(session);

            await session.abortTransaction();

            if (!existingAccount) {
                return res.status(404).json({
                    message: "Account not found"
                });
            }

            return res.status(400).json({
                message: "Insufficient balance"
            });
        }

        const [transaction] = await transactionModel.create(
            [
                {
                    fromAccount: account._id,
                    toAccount: null,
                    amount,
                    type: "WITHDRAWAL",
                    status: "SUCCESS"
                }
            ],
            { session }
        );

        await session.commitTransaction();

        return res.status(200).json({
            message: "Money withdrawn successfully",
            accountNumber: account.accountNumber,
            updatedBalance: account.balance,
            transaction
        });

    } catch (error) {
        if (session && session.inTransaction()) {
            await session.abortTransaction();
        }

        console.error("Withdrawal error:", error);

        return res.status(500).json({
            message: "Withdrawal failed"
        });

    } finally {
        if (session) {
            await session.endSession();
        }
    }
}


// TRANSFER MONEY
async function transferMoney(req, res) {
    let session;

    try {
        const {
            senderAccountNumber,
            receiverAccountNumber,
            amount
        } = req.body;

        if (
            !senderAccountNumber ||
            !receiverAccountNumber ||
            !Number.isSafeInteger(amount) ||
            amount <= 0
        ) {
            return res.status(400).json({
                message: "Enter valid account numbers and positive integer amount"
            });
        }

        if (senderAccountNumber === receiverAccountNumber) {
            return res.status(400).json({
                message: "Sender and receiver cannot be the same"
            });
        }

        session = await mongoose.startSession();
        session.startTransaction();

        // Deduct money from sender
        const sender = await accountModel.findOneAndUpdate(
            {
                accountNumber: senderAccountNumber,
                user: req.user._id,
                balance: { $gte: amount }
            },
            {
                $inc: {
                    balance: -amount
                }
            },
            {
                new: true,
                session
            }
        );

        if (!sender) {
            const existingSender = await accountModel.findOne({
                accountNumber: senderAccountNumber,
                user: req.user._id
            }).session(session);

            await session.abortTransaction();

            return res.status(existingSender ? 400 : 404).json({
                message: existingSender
                    ? "Insufficient balance"
                    : "Sender account not found"
            });
        }

        // Add money to receiver
        const receiver = await accountModel.findOneAndUpdate(
            {
                accountNumber: receiverAccountNumber
            },
            {
                $inc: {
                    balance: amount
                }
            },
            {
                new: true,
                session
            }
        );

        if (!receiver) {
            await session.abortTransaction();

            return res.status(404).json({
                message: "Receiver account not found"
            });
        }

        // Create transfer record
        const [transaction] = await transactionModel.create(
            [
                {
                    fromAccount: sender._id,
                    toAccount: receiver._id,
                    amount,
                    type: "TRANSFER",
                    status: "SUCCESS"
                }
            ],
            { session }
        );

        // Commit all operations
        await session.commitTransaction();

        return res.status(200).json({
            message: "Money transferred successfully",
            senderAccountNumber: sender.accountNumber,
            receiverAccountNumber: receiver.accountNumber,
            updatedBalance: sender.balance,
            transaction
        });

    } catch (error) {
        if (session && session.inTransaction()) {
            await session.abortTransaction();
        }

        console.error("Transfer error:", error);

        return res.status(500).json({
            message: "Money transfer failed"
        });

    } finally {
        if (session) {
            await session.endSession();
        }
    }
}


// GET TRANSACTION HISTORY
async function getTransactionHistory(req, res) {
    try {
        const account = await accountModel.findOne({
            user: req.user._id
        });

        if (!account) {
            return res.status(404).json({
                message: "Account not found"
            });
        }

        const transactions = await transactionModel.find({
            $or: [
                { fromAccount: account._id },
                { toAccount: account._id }
            ]
        })
        .sort({ createdAt: -1 })
        .populate("fromAccount", "accountNumber")
        .populate("toAccount", "accountNumber");

        return res.status(200).json({
            message: "Transaction history fetched successfully",
            totalTransactions: transactions.length,
            transactions
        });

    } catch (error) {
        console.error("Transaction history error:", error);

        return res.status(500).json({
            message: "Failed to fetch transaction history"
        });
    }
}


module.exports = {
    depositMoney,
    withdrawMoney,
    transferMoney,
    getTransactionHistory
};