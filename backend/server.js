import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"

dotenv.config()

const app = express();
app.use(express.json())

const PORT = process.env.PORT || 5001
const serverConnect = async () => {
    try {
        await mongoose.connect(process.env.MONGODB);
        app.listen(PORT, () => console.log(`server is running on ${PORT}`))
        console.log("server connected properly")
    } catch (error) {
        console.error( "server error", error)
    }
}
app.get("/", (req,res) => {
    res.send("Hello world")
})
serverConnect();


