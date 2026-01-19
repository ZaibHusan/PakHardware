import express from "express";
import { adminlogin, adminlogout, downloadInvoice, getOrderlist, isAdminlogin, Productadd, Productdelete, Productget, Productupdate, toggleStatus, updateOrderStatus, UpdateUserStatus, Userlist } from "../Controller/admin.Controller.js";
import { adminMiddlewar } from "../middlewear/admin.middlewar.js";
import Upload from "../middlewear/Mediahandle.js";
const AdminRoutes = express.Router();


AdminRoutes.post("/login", adminlogin);
AdminRoutes.post("/logout", adminlogout);
AdminRoutes.get("/isAdminlogin", adminMiddlewar, isAdminlogin);
AdminRoutes.post("/Productadd", adminMiddlewar, Upload.array("images", 4), Productadd);
AdminRoutes.delete("/Productdelete/:id", adminMiddlewar, Productdelete)
AdminRoutes.get("/Productget", adminMiddlewar, Productget)
AdminRoutes.patch("/Productupdate/:id", adminMiddlewar, Productupdate)
AdminRoutes.patch("/toggleStatus/:id", adminMiddlewar, toggleStatus)
AdminRoutes.get("/getOrderlist", adminMiddlewar, getOrderlist)
AdminRoutes.patch("/updateOrder/:id", adminMiddlewar, updateOrderStatus)
AdminRoutes.get("/downloadInvoice/:id", adminMiddlewar, downloadInvoice)
AdminRoutes.get("/Userlist", adminMiddlewar, Userlist)
AdminRoutes.put("/UpdateUserStatus/:id", adminMiddlewar, UpdateUserStatus)



export default AdminRoutes