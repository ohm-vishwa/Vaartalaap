import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error("MONGODB_URI is required");
    }
    await mongoose.connect(uri);
    console.log("✅ MongoDB connected sucessfully");
  } catch (error) {
    console.log("❌ MongoDB connection error:", error);
    process.exit(1); // exit with failure
    // status code 1 means failure
    // status code 0 means success
  }
};
