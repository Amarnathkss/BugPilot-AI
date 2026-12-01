import mongoose from "mongoose"

export const connectDB = async () => {
    try {
        const connectionString = process.env.MONGODB_URI

        if (!connectionString) {
            throw new Error("MONGODB_URI is missing from environment variables.")
        }

        await mongoose.connect(connectionString)
        console.log(`MongoDB Connected: ${mongoose.connection.name}`)

    } catch (error) {
        console.error("MongoDB connection failed", error.message)
        throw error
    }
}