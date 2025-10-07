import express from "express"
import cors from "cors"
import { connectDB } from "./Config/db.js"
import userRouter from "./Routes/userRoute.js"
import "dotenv/config.js"
import bookRoute from "./Routes/bookRoute.js"


//app config
const app = express()
const port =  process.env.PORT || 4000
//middleware
app.use(express.json())
app.use(cors())

// db connection
connectDB();

//api endpoints
app.use("/api/user",userRouter)
app.use("/api/book",bookRoute)


app.get("/",(req,res)=>{
    res.send("API working")
})

app.listen(port,()=>{
    console.log(`Server started on http://localhost:${port}`)
})
