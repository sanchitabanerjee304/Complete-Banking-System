const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        const mongoURI = process.env.MONGO_URI;

        // Check whether the environment variable exists
        if (!mongoURI) {
            throw new Error("MONGO_URI is missing from environment variables");
        }

        // Connect to MongoDB Atlas
        const connection = await mongoose.connect(mongoURI, {
            serverSelectionTimeoutMS: 10000,
        });

        console.log(
            `Database connected successfully: ${connection.connection.host}`
        );

    } catch (error) {
        console.error("Database connection failed:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;