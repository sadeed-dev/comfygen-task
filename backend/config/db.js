import mongoose from "mongoose";

export async function connectDB() {
  try {
    console.log("checking mongo uri...", process.env.MONGO_URI);
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB is Connected");
  } catch (err) {
    console.error(" DB  Error:", err.message);
    process.exit(1);
  }
}
