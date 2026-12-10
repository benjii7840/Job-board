import express from "express"
import dotenv from "dotenv"

dotenv.config()

const app = express();
app.use(express.json())

const PORT = process.env.PORT

app.get("/", (req,res) => {
    res.send("Hello world")
})

app.listen(process.env.PORT, () => console.log("server is running on `${PORT}` 5001"))