import mongoose from "mongoose";
import { DB_NAME } from "../constants/constants.js";

export const connectDB = async (req,res) => {
    try {
       const connectionInstance = await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`) 
        if (connectionInstance) {
            console.log(`DB CONNECTED SUCCESSFULLY ON:${connectionInstance.connection.host}`);
        }
    } catch (error) {
        console.log(error.message);
        return res.status(500).json({message:error.message})
    }
    
}