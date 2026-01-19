import jwt from "jsonwebtoken";
import Product from "../Models/Product.schema.js";
import cloudinary from "../Config/Cloudinay.js";
import mongoose from "mongoose";
import Order from "../Models/Order.schema.js";
import { generateInvoicePDF } from "../utils/invoiceGenerator.js";
import User from "../Models/User.schema.js";
import transporter from "../Config/mailer.js";
import path from "path";
import fs from "fs";


export const adminlogin = (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.send({
            success: false,
            message: "please enter email and password"
        })
    }

    try {
        const isAdminemail = email === process.env.ADMIN_EMAIL;

        if (!isAdminemail) {
            return res.send({
                success: false,
                message: "Admin email not found"
            })
        }

        const isAdminpassword = password === process.env.ADMIN_PASSWORD;

        if (!isAdminpassword) {
            return res.send({
                success: false,
                message: "Admin password is not correct"
            })
        }

        const token = jwt.sign({ id: "Admin", email: email }, process.env.JWT_SECRET_KEY, {
            expiresIn: 24 * 60 * 60
        });

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 12 * 60 * 60 * 1000
        })

        console.log("Admin login successfully")

        return res.send({
            success: true,
            message: "Admin login successfully"
        })


    } catch (error) {
        return res.send({
            success: false,
            message: error.message,
        })
    }
}


export const adminlogout = (req, res) => {
    const token = req.cookies.token;
    if (!token) {
        return res.send({
            success: true,
            message: "Admin is already logut"
        })
    }
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
        });

        console.log("Admin logout successfully")
        return res.send({
            success: true,
            message: "Admin logout successfully"
        })
    } catch (error) {
        return res.send({
            success: false,
            message: error.message || "something went wrong during logout"
        })
    }
}


export const isAdminlogin = (req, res) => {
    try {
        if (req.user) {
            return res.send({
                success: true,
                message: "Admin is already login"
            })
        }
        return res.send({
            success: false,
            message: "Admin is not login"
        })
    } catch (error) {
        console.log(error);
        res.send({
            success: false,
            message: error.message || "something went wrong in islogin section"
        })
    }
}



export const Productadd = async (req, res) => {

    const {
        name,
        brand,
        originalPrice,
        price,
        stock,
        category,
        description
    } = req.body;


    if (!name || !brand || !originalPrice || !price || !description || !stock || !category) {
        return res.send({
            success: false,
            message: "Please enter all fields"
        })

    }



    try {




        if (!req.files) {
            return res.send({
                success: false,
                message: "please upload image"
            })
        }

        const image = req.files.map((file) => {
            return {
                url: file.path,
                filename: file.filename
            }
        })


        const productstructure = {
            name,
            brand,
            originalPrice,
            price,
            stock,
            image,
            category,
            description
        };

        const newProduct = new Product(productstructure);
        await newProduct.save();

        return res.send({
            success: true,
            message: "Product added successfully"
        })

    } catch (error) {
        return res.send({
            success: false,
            message: error.message
        })
    }

}



export const Productget = async (req, res) => {

    try {

        const products = await Product.find();

        if (!products) {
            return res.send({
                seccuss: false,
                message: "Product not found"
            })
        } else {
            return res.send({
                success: true,
                message: "Product found",
                products
            })
        }


    } catch (error) {
        return res.send({
            success: false,
            message: "Error occure in product getting"
        })
    }
}



export const Productupdate = async (req, res) => {
    const { id } = req.params;

    if (!id) {
        return res.send({
            success: false,
            message: "please give a product id"
        })
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.send({
            success: false,
            message: "invalid id"
        })
    }

    try {

        const product = await Product.findById(id);
        if (!product) {
            return res.send({
                success: false,
                message: "Product not found"
            })
        }


        product.name = req.body.name ?? product.name;
        product.brand = req.body.brand ?? product.brand;
        product.originalPrice = req.body.originalPrice ?? product.originalPrice;
        product.price = req.body.price ?? product.price;
        product.stock = req.body.stock ?? product.stock;
        product.category = req.body.category ?? product.category;
        product.description = req.body.description ?? product.description;



        await product.save();

        res.send({
            success: true,
            message: "Product updated successfully"
        })

    } catch (error) {
        return res.send({
            success: false,
            message: "Error occure in product updating",
        })

    }


}

// {--------product Deleting ---------------}


export const Productdelete = async (req, res) => {
    const { id } = req.params;

    if (!id) {
        return res.send({
            success: false,
            message: "please give a product id"
        })
    }


    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.send({
            success: false,
            message: "invalid id"
        })
    }

    try {


        const productDelet = await Product.findByIdAndDelete(id);
        if (!productDelet) {
            return res.send({
                success: false,
                message: "Product not found"
            })
        }

        const images = productDelet.image;

        for (let image of images) {
            const publicId = image.filename;
            await cloudinary.uploader.destroy(publicId);
        }

        res.send({
            success: true,
            message: "Product successfully deleted"
        })

    } catch (error) {
        return res.send({
            success: false,
            message: "Error occure in product Deleting"
        })
    }
}


export const toggleStatus = async (req, res) => {
    const { id } = req.params;
    const { CurrentStatus } = req.body;

    if (!id) {
        return res.send({
            success: false,
            message: "please add full details"
        })
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.send({
            success: false,
            message: "invalid id"
        })
    }

    try {
        const product = await Product.findById(id);

        if (!product) {
            return res.send({
                success: false,
                message: "Product not found"
            })
        }

        product.status = !CurrentStatus;

        await product.save();

        res.send({
            success: true,
            message: "Product status updated successfully"
        })
    } catch (error) {
        return res.send({
            success: false,
            message: "Error occure in product status updating"
        })
    }
}




export const getOrderlist = async (req, res) => {
    try {
        const orderlist = await Order.find()
            .select("_id notes id createdAt orderStatus items totalAmount deliveryFee paymentMethod shippingAddress")
            .sort({ createdAt: -1 });
        if (!orderlist || orderlist.length === 0) {
            return res.send({
                success: false,
                message: "order not found"
            })
        }
        res.send({
            success: true,
            orderlist
        })
    } catch (error) {
        console.log(error);
        return res.send({
            success: false,
            message: error.message || "something went wrong in order getting"
        })
    }
}



export const updateOrderStatus = async (req, res) => {
    const { id } = req.params;
    const { orderStatus } = req.body;

    if (!id) {
        return res.send({
            success: false,
            message: "please add full details"
        })
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.send({
            success: false,
            message: "invalid id"
        })
    }
    try {
        const order = await Order.findById(id);

        if (!order) {
            return res.send({
                success: false,
                message: "Order not found"
            })
        }


        order.orderStatus = orderStatus;
        await order.save();







        const filePath = path.join(process.cwd(), "emails", "Templet", "order-status-update.html");
        let html = fs.readFileSync(filePath, "utf-8");

        // map status to human message
        let statusMessage = "";

        switch (order.orderStatus) {
            case "processing":
                statusMessage = "Your order is currently being processed and prepared for shipment.";
                break;
            case "shipped":
                statusMessage = "Good news! Your order has been shipped and is on its way to you.";
                break;
            case "delivered":
                statusMessage = "Your order has been successfully delivered. We hope you enjoy your purchase.";
                break;
            case "cancelled":
                statusMessage = "Your order has been cancelled. If this is unexpected, please contact support.";
                break;
            default:
                statusMessage = "Your order status has been updated.";
        }

        // replace placeholders
        html = html.replace(/{{name}}/g, order.shippingAddress.fullName);
        html = html.replace(/{{orderId}}/g, order.id);
        html = html.replace(/{{orderStatus}}/g, order.orderStatus.toUpperCase());
        html = html.replace(/{{statusMessage}}/g, statusMessage);
        html = html.replace(/{{updateDate}}/g, new Date().toLocaleDateString("en-GB"));
        html = html.replace(/{{phone}}/g, order.shippingAddress.phone);
        html = html.replace(/{{addressLine1}}/g, order.shippingAddress.addressLine1);
        html = html.replace(/{{city}}/g, order.shippingAddress.city);
        html = html.replace(/{{state}}/g, order.shippingAddress.state || "");
        html = html.replace(/{{country}}/g, order.shippingAddress.country);
        html = html.replace(/{{year}}/g, new Date().getFullYear());

        // send email
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: order.userInfo.email,
            subject: `Order ${order.id} Status Updated - ${order.orderStatus.toUpperCase()}`,
            html
        });






        res.send({
            success: true,
            message: "Order status updated successfully"
        })

    } catch (error) {
        console.log(error);
        return res.send({
            success: false,
            message: error.message || "something went wrong in order status updating"
        })
    }
}







export const downloadInvoice = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Order ID is required"
            });
        }

        const order = await Order.findById(id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        // Set headers for PDF download
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader(
            "Content-Disposition",
            `attachment; filename=invoice-${order.orderNumber || order._id}.pdf`
        );

        // Generate and stream PDF
        generateInvoicePDF(order, res);

    } catch (error) {
        console.log("Invoice Error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to generate invoice"
        });
    }
};




export const Userlist = async (req, res) => {
    try {
        const userlist = await User.find();

        if (!userlist || userlist.length === 0) {
            return res.send({
                success: false,
                message: "user not found"
            })
        }

        const users = userlist.map((user) => ({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            status: user.isBlocked,
            createdAt: new Date(user.createdAt).toLocaleString(),

        }))

        res.send({
            success: true,
            users
        })

    } catch (error) {

    }
}



export const UpdateUserStatus = async (req, res) => {
    const { id } = req.params;
    const { CurrentStatus } = req.body;

    if (!id) {
        return res.send({
            success: false,
            message: "please add full details"
        })
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.send({
            success: false,
            message: "invalid id"
        })
    }
    try {
        const user = await User.findById(id);

        if (!user) {
            return res.send({
                success: false,
                message: "User not found"
            })
        }

        user.isBlocked = !CurrentStatus;
        await user.save();
        res.send({
            success: true,
            message: "User status updated successfully"
        })

    } catch (error) {
        console.log(error);
        return res.send({
            success: false,
            message: error.message || "something went wrong in user status updating"
        })
    }
}