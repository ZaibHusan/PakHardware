import express from "express";
import { adminMiddlewar } from "../middlewear/admin.middlewar.js";
import { getStoreSettings, updateSettings } from "../Controller/Store.controller.js";
import { getDashboardData } from "../Controller/DashboardData.controller.js";


const Storeroutes = express.Router();


Storeroutes.get("/", (req, res) => {
    res.send({
        success: true,
        message: "store is running successfully"
    })
})

Storeroutes.get("/getsettings", adminMiddlewar, getStoreSettings)
Storeroutes.put("/updateSettings", adminMiddlewar, updateSettings)
Storeroutes.get("/getDashboardData", adminMiddlewar, getDashboardData)



export default Storeroutes