import Order from "../Models/Order.schema.js";
import Product from "../Models/Product.schema.js";
import User from "../Models/User.schema.js";

export const getDashboardData = async (req, res) => {
    try {

        const totalOrders = await Order.countDocuments();
        const totalProducts = await Product.countDocuments();
        const totalUsers = await User.countDocuments();


        const pendingOrders = await Order.countDocuments({ orderStatus: "pending" });
        const cancelledOrders = await Order.countDocuments({ orderStatus: "cancelled" });
        const deliveredOrders = await Order.countDocuments({ orderStatus: "delivered" });
        const processingOrders = await Order.countDocuments({ orderStatus: "processing" });
        const shippedOrders = await Order.countDocuments({ orderStatus: "shipped" });


        const revenueResult = await Order.aggregate([
            {
                $match: { orderStatus: "delivered" }
            },
            {
                $group: {
                    _id: null,
                    totalRevenue: { $sum: "$totalAmount" }
                }
            }
        ]);

        console.log(revenueResult);


        const totalRevenue = revenueResult[0]?.totalRevenue || 0;


        const latestOrders = await Order.find()
            .sort({ createdAt: -1 })
            .limit(5)
            .populate("user", "name email")
            .select("id totalAmount orderStatus createdAt");

        const lastOrderAmount = latestOrders.length > 0
            ? latestOrders[0].totalAmount
            : 0;

        console.log(latestOrders);
        console.log("Last Order Amount:", lastOrderAmount);


        const startOfWeek = new Date();
        startOfWeek.setHours(0, 0, 0, 0);
        startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay() + 1);

        const endOfWeek = new Date(startOfWeek);
        endOfWeek.setDate(endOfWeek.getDate() + 7);

        const weeklySalesRaw = await Order.aggregate([
            {
                $match: {
                    createdAt: { $gte: startOfWeek, $lt: endOfWeek },
                    orderStatus: "delivered"
                }
            },
            {
                $group: {
                    _id: { $dayOfWeek: "$createdAt" },
                    totalSales: { $sum: "$totalPrice" }
                }
            }
        ]);

        const daysMap = {
            1: "Sun",
            2: "Mon",
            3: "Tue",
            4: "Wed",
            5: "Thu",
            6: "Fri",
            7: "Sat"
        };

        const weeklySales = [
            { name: "Mon", sales: 0 },
            { name: "Tue", sales: 0 },
            { name: "Wed", sales: 0 },
            { name: "Thu", sales: 0 },
            { name: "Fri", sales: 0 },
            { name: "Sat", sales: 0 },
            { name: "Sun", sales: 0 }
        ];

        weeklySalesRaw.forEach(item => {
            const dayName = daysMap[item._id];
            const dayObj = weeklySales.find(d => d.name === dayName);
            if (dayObj) dayObj.sales = item.totalSales;
        });


        return res.send({
            success: true,
            data: {
                totalOrders,
                totalProducts,
                totalUsers,
                totalRevenue,
                pendingOrders,
                cancelledOrders,
                deliveredOrders,
                latestOrders,
                weeklySales,
                processingOrders,
                shippedOrders,
                lastOrderAmount

            }
        });

    } catch (error) {
        return res.send({
            success: false,
            message: error.message
        });
    }
};
