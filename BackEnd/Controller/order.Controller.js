import Order from "../Models/Order.schema.js";
import User from "../Models/User.schema.js";
import product from "../Models/Product.schema.js";
import { nanoid } from "nanoid";
import fs from "fs";
import path from "path";

import StoreSettings from "../Models/Store.schema.js";
import transporter from "../Config/mailer.js";

export const createOrder = async (req, res) => {
    try {
        const userId = req.user.id;

        const {
            items,
            shippingAddress,
            paymentMethod,
            notes
        } = req.body;

        if (!items || items.length === 0) {
            return res.status(400).json({ success: false, message: "Items are required" });
        }

        if (!shippingAddress) {
            return res.status(400).json({ success: false, message: "Shipping address is required" });
        }

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }




        let totalAmount = 0;

        const formattedItems = items.map(item => {
            totalAmount += item.price * item.quantity;
            return {
                product: item.product,
                name: item.name,
                image: item.image,
                price: item.price,
                quantity: item.quantity
            };
        });

        const settings = await StoreSettings.findOne();

        const deliveryFee = settings?.deliveryFee || 0;
        totalAmount += deliveryFee;

        const orderNumber = `PKH-${nanoid(4).toUpperCase()}`;

        const order = {
            user: user._id,
            userInfo: {
                name: shippingAddress.fullName,
                email: user.email
            },
            items: formattedItems,
            shippingAddress,
            paymentMethod,
            deliveryFee,
            totalAmount,
            notes,
            id: orderNumber
        }

        const Ordersaving = new Order(order);
        await Ordersaving.save();









        // ================== ORDER CONFIRMATION EMAIL ==================

        const filePath = path.join(process.cwd(), "emails", "Templet", "order-confirmation.html");
        let html = fs.readFileSync(filePath, "utf-8");

        // format date
        const orderDate = new Date().toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });

        // calculate subtotal
        const subTotal = formattedItems.reduce((acc, item) => {
            return acc + item.price * item.quantity;
        }, 0);

        // generate items HTML
        const itemsHtml = formattedItems.map(item => `
  <tr>
    <td style="padding:10px; font-size:13px; color:#111827; border-bottom:1px solid #e5e7eb;">
      ${item.name}
    </td>
    <td style="padding:10px; font-size:13px; color:#111827; text-align:center; border-bottom:1px solid #e5e7eb;">
      ${item.quantity}
    </td>
    <td style="padding:10px; font-size:13px; color:#111827; text-align:right; border-bottom:1px solid #e5e7eb;">
      Rs ${item.price}
    </td>
  </tr>
`).join("");

        // simple replace
        html = html.replace(/{{name}}/g, shippingAddress.fullName);
        html = html.replace(/{{orderId}}/g, orderNumber);
        html = html.replace(/{{orderDate}}/g, orderDate);
        html = html.replace(/{{phone}}/g, shippingAddress.phone);
        html = html.replace(/{{addressLine1}}/g, shippingAddress.addressLine1);
        html = html.replace(/{{city}}/g, shippingAddress.city);
        html = html.replace(/{{state}}/g, shippingAddress.state || "");
        html = html.replace(/{{country}}/g, shippingAddress.country);
        html = html.replace(/{{items}}/g, itemsHtml);
        html = html.replace(/{{subTotal}}/g, subTotal);
        html = html.replace(/{{deliveryFee}}/g, deliveryFee);
        html = html.replace(/{{totalAmount}}/g, totalAmount);
        html = html.replace(/{{paymentMethod}}/g, paymentMethod === "cash" ? "Cash on Delivery" : "Online");
        html = html.replace(/{{year}}/g, new Date().getFullYear());

        // send email
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: user.email,
            subject: `Your Order ${orderNumber} has been placed successfully`,
            html
        });



        res.status(201).json({
            success: true,
            message: "Order placed successfully",
            order
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to create order"
        });
    }
};


export const Getorder = async (req, res) => {

    const userId = req.user.id;
    if (!userId) {
        return res.send({
            success: false,
            message: "log again then access the order"
        })
    }

    try {

        const toatlOrder = await Order.find({ user: userId })
            .select(
                "_id id createdAt orderStatus items totalAmount deliveryFee paymentMethod shippingAddress"
            )
            .lean();


        if (!toatlOrder || toatlOrder.length === 0) {
            return res.send({
                success: false,
                message: "order not found"
            })
        }



        const Orderformating = toatlOrder.map((order) => {
            const subtotal = order.items.reduce((acc, item) => {
                return acc + item.price * item.quantity
            }, 0)
            return ({
                id: order.id,
                createdAt: new Date(order.createdAt).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric"
                }),
                status: order.orderStatus,
                items: order.items.length,
                subtotal: subtotal,
                shippingFee: order.deliveryFee,
                total: order.totalAmount,
                address: `${order.shippingAddress.addressLine1}, ${order.shippingAddress.city}, ${order.shippingAddress.state}`,
                paymentMethod: order.paymentMethod === "cash" ? "Cash on Delivery" : "Online"
            })
        })


        res.send({
            success: true,
            message: "the following is you order cart",
            Orderformating
        })

    } catch (error) {

    }

}

