import express from "express"
import { userMiddlewar } from "../middlewear/user.middlewar.js";
import { addToCart, getCart, mergeCart, removeFromCart, updateCart } from "../Controller/cart.Controller.js";

const Cartroutes = express.Router();



Cartroutes.get("/", (req, res) => {
  res.send({
    success: true,
    message: "cart is running successfully"
  })
})


Cartroutes.post("/addcart", userMiddlewar, addToCart)
Cartroutes.get("/getcart", userMiddlewar, getCart)
Cartroutes.patch("/updatecart", userMiddlewar, updateCart)
Cartroutes.delete("/removecart/:id", userMiddlewar, removeFromCart)
Cartroutes.post("/mergecart", userMiddlewar, mergeCart)

export default Cartroutes;
