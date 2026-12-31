import mongoose from "mongoose";
import dns from "node:dns";
import HttpError from "../middleware/HttpError.js";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

async function connectDB() {
  try {
    const connect = await mongoose.connect(process.env.MONGO_URI);

    console.log("Db connected");

    return connect;
  } catch (error) {
    throw new HttpError(error.message, 500);
  }
}

export default connectDB;