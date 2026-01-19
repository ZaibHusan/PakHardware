import express from "express";
import { Getproduct, GetproductById } from "../Controller/getproduct.Controller.js";



const getproductRoutes = express.Router();

getproductRoutes.get("/getproduct", Getproduct);
getproductRoutes.get("/getproduct/:id", GetproductById);





export default getproductRoutes