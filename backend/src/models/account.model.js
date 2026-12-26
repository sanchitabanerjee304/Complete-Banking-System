const mongoose = require("mongoose");
const crypto = require("crypto");

const accountSchema = new mongoose.Schema(
    {
        accountNumber: {
            type: String,
            required: true,
            unique: true
        },

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
        },

        accountType: {
            type: String,
            enum: ["SAVINGS", "CURRENT"],
            default: "SAVINGS"
        },

        balance: {
            type: Number,
            default: 0,
            min: 0
        },

        status: {
            type: String,
            enum: ["ACTIVE", "FROZEN", "CLOSED"],
            default: "ACTIVE"
        }
    },
    {
        timestamps: true
    }
);

accountSchema.statics.generateAccountNumber = function () {
    return crypto.randomInt(1000000000, 10000000000).toString();
};

const accountModel = mongoose.model("Account", accountSchema);

module.exports = accountModel;