import mongoose from 'mongoose';
export const connectDb = async () => {
    try {
        const conn=await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB connected succesfully`);
    } catch (error) {
        console.error(`Error connection to database: ${error.message}`);
        process.exit(1);
    }
}