import app from "./app.js"
import connectDb from "./config/db.js"

const port = process.env.PORT
const startServer = async () => {
    try {
        await connectDb()
        app.listen(port ?? 5000, () => {
            console.log(`server running on the ${port}`);

        })
    } catch (error) {
        console.log('Failed to run the server')
    }
}
startServer()