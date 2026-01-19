import express from "express";
import { userMiddlewar } from "../middlewear/user.middlewar.js";
import { createOrder, Getorder } from "../Controller/order.Controller.js";


const Orderroutes = express.Router();



Orderroutes.post("/createOrder",userMiddlewar, createOrder)
Orderroutes.get("/Getorder",userMiddlewar, Getorder)

export default Orderroutes