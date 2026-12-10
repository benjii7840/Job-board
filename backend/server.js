import express from "express"
import dotenv from "dotenv"

const app = express();

app.get("/", (req,res) => {
    res.send("Hello world")
})

app.listen(process.env.PORT, () => console.log("server is running on port 5001"))