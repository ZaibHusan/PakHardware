import express from "express"
import cors from "cors"
import AdminRoutes from "./routes/admin.routes.js"
import cookieParser from "cookie-parser"
import dotenv from "dotenv"
import connectDB from "./Config/MongoDB.js"
import Userroutes from "./routes/user.routes.js"
import getproductRoutes from "./routes/getproduct.routes.js"
import Cartroutes from "./routes/Cart.routes.js"
import Orderroutes from "./routes/Order.routes.js"
import Storeroutes from "./routes/Stroe.routes.js"

const app = express()


dotenv.config()
connectDB()
app.use(express.json())
app.use(cookieParser())


app.use(cors({
    origin: [
        "http://localhost:5173",
        "http://localhost:5174",
        "https://pak-hardware-front-ffiubw8pc-zaibhusans-projects.vercel.app",
        "https://pakhardwares.com",
        "https://admin.pakhardwares.com"
    ],
    credentials: true
}));





app.get("/", (req, res) => {
    res.send("Backend running successfully...")
})



app.use("/Adminroutes", AdminRoutes)
app.use("/Userroutes", Userroutes)
app.use("/Product", getproductRoutes);
app.use("/Cartroutes", Cartroutes);
app.use("/Orderroutes", Orderroutes)
app.use("/Storeroutes", Storeroutes)

export default app;