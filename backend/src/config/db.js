import mongoose from "mongoose"

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_DB_URL)
        console.log('mongo db connected')
    } catch (error) {
        console.log(`Failed to connect mongo db ${error.message}`)
        process.exit(1)

    }
}
export default connectDb;