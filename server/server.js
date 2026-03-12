
const express=require("express")
const mongoose=require("mongoose")
const cors=require("cors")

const auth=require("./routes/auth")
const products=require("./routes/products")
const orders=require("./routes/orders")

const app=express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://localhost:27017/ecommer")
.then(()=>console.log("MongoDB Connected"))

app.use("/api/auth",auth)
app.use("/api/products",products)
app.use("/api/orders",orders)

app.listen(5000,()=>console.log("Server running on 5000"))
