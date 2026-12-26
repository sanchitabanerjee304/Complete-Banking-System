const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
    {
        fromAccount: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Account",
            default: null
        },

        toAccount: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Account",
            default: null
        },

        amount: {
            type: Number,
            required: true,
            min: 1
        },

        type: {
            type: String,
            enum: ["DEPOSIT", "WITHDRAWAL", "TRANSFER"],
            required: true
        },

        status: {
            type: String,
            enum: ["PENDING", "SUCCESS", "FAILED"],
            default: "PENDING"
        }
    },
    {
        timestamps: true
    }
);

const transactionModel = mongoose.model(
    "Transaction",
    transactionSchema
);

module.exports = transactionModel;