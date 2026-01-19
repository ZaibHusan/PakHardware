import express from "express";
import { isUserlogin, logIn, logout, profileEdit, signIn, UserContact } from "../Controller/user.controller.js";
import { userMiddlewar } from "../middlewear/user.middlewar.js";
import Upload from "../middlewear/Mediahandle.js";



const Userroutes = express.Router();



Userroutes.post("/", (req, res) => {
    res.send("user routes")
})

Userroutes.post("/signIn", signIn)
Userroutes.post("/logIn", logIn)
Userroutes.post("/logout", logout)
Userroutes.post("/isUserlogin", userMiddlewar, isUserlogin)
Userroutes.post("/profileEdit", userMiddlewar, Upload.single("avatar"), profileEdit)
Userroutes.post("/UserContact", UserContact)



export default Userroutes;