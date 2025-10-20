const mongoose = require("mongoose");

module.exports.connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;

    if (!mongoUri) {
      throw new Error("MONGO_URI environment variable is not set");
    }

    // Add security options to MongoDB connection
    const options = {
      retryWrites: true,
      w: "majority",
      appName: process.env.NODE_ENV || "imposter_among_friends",
      // Connection pooling
      maxPoolSize: 10,
      minPoolSize: 2,
      // Timeout settings
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    };

    await mongoose.connect(mongoUri, options);

    if (process.env.NODE_ENV === "development") {
      console.log("Development database connected");
    } else if (process.env.NODE_ENV === "production") {
      console.log("Production database connected");
    } else {
      console.log("Database connected");
    }

    // Handle connection events
    mongoose.connection.on("error", (err: any) => {
      console.error("MongoDB connection error:", err);
    });

    mongoose.connection.on("disconnected", () => {
      console.log("MongoDB disconnected");
    });

    // Graceful shutdown
    process.on("SIGINT", async () => {
      await mongoose.connection.close();
      console.log("MongoDB connection closed through app termination");
      process.exit(0);
    });
  } catch (error: any) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
};
