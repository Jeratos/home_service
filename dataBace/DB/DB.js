import mongoose from "mongoose";
// lib/DBconnect/connect.js
// This file is responsible for connecting to the MongoDB database using Mongoose.

let isConnected = false;
let URL="mongodb+srv://ayush:ayushtest@cluster0.mmyww.mongodb.net/homeService?retryWrites=true&w=majority&appName=Cluster0"
async function connectDB() {
  if (!isConnected) {
    try {
      await mongoose.connect(URL);
      isConnected = true;
      console.log("MongoDB connected...");
    } catch (error) {
      console.error("MongoDB connection error:", error);
    }
  }
}

export default connectDB;