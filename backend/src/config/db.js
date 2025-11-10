//4 backend/src/config/db.js

import mongoose from 'mongoose'

export const connectDB = async () =>{
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDb Connected Successfully")

    } catch (error) {
        console.error("Error Connecting to MongoDB", error)
        process.exit(1) //exit process with failure,, (0) means success and (1) means failure

    }

}