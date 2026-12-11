import mongoose from "mongoose"


const connectDB = async () => {
    try {
        await mongoose.connect("mongodb+srv://adithyac76_db_user:ETVKxpxDkkoChMBz@cluster0.kfen5ue.mongodb.net/")
        console.log("Mongo DB connected successfully")
    } catch (error) {
        console.log("Error connecting to MongoDB", error);
            
    }
};