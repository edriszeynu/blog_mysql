import express from "express"
import postRoute from "./routes/posts.js"
import authRoute from "./routes/auth.js"
import userRoute from "./routes/users.js"
import cookieParser from "cookie-parser"
const app=express()
app.use(express.json())
app.use(cookieParser())

app.use("/api/posts",postRoute)
app.use("/api/auth",authRoute)
app.use("/api/users",userRoute)
// app.get("test",(req,res)=>{
//     res.send("test")
// })
app.listen(3000,()=>{
    console.log("my sql connected")
})