import mongoose from "mongoose";
import { configDotenv } from "dotenv";

configDotenv()

async function connectDB(){
    await mongoose.connect(process.env.MONGO_URI)
    console.log("DB Connected")
}

export default connectDB ;