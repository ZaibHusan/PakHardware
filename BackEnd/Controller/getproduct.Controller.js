import mongoose from "mongoose";
import Product from "../Models/Product.schema.js";



export const Getproduct = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const search = req.query.search || "";
        const category = req.query.category || "";



        console.log("page", page, "limit", limit, "search", search, "category", category);

        const skip = (page - 1) * limit;


        let filter = {};

        if (search) {
            filter = {
                $or: [
                    { name: { $regex: search, $options: "i" } },
                    { description: { $regex: search, $options: "i" } },
                    { category: { $regex: search, $options: "i" } },
                    { brand: { $regex: search, $options: "i" } }

                ]
            }
        }

        if (category) {
            filter.category = category;
        }

        const product = await Product.find(filter)
            .select("name brand price originalPrice image.url category description totalSold")
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });

        const totalProduct = await Product.countDocuments(filter);
        const totalPages = Math.ceil(totalProduct / limit);

        console.log("totalpage", totalPages)

        if (product.length === 0) {
            return res.send({
                success: false,
                message: "Product not found"
            })
        }


        return res.send({
            success: true,
            message: "Product found",
            product,
            totalProduct,
            totalPages,
            currentPage: page
        })
    } catch (error) {
        console.log(error);
        return res.send(error);
    }
}



export const GetproductById = async (req, res) => {
    const productId = req.params.id;


    if(!productId){
        return res.send({
            success: false,
            message: "Please enter a product id"
        })
    }
    if(!mongoose.Types.ObjectId.isValid(productId)){
        return res.send({
            success: false,
            message: "Invalid product id"
        })
    }
    try {
        const product = await Product.findById(productId).select("name brand price originalPrice image.url category description totalSold");
        if (!product) {
            return res.send({
                success: false,
                message: "Product not found"
            })
        }
        return res.send({
            success: true,
            message: "Product found",
            product
        })
    } catch (error) {
        console.log(error);
        return res.send(error);
    }
}