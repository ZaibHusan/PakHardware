import mongoose from "mongoose";


const ProductSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    brand: {
        type: String,
        required: true
    },

    originalPrice: {
        type: Number,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    stock: {
        type: Number,
        required: true,
        default: 0
    },

    image: {
        type: Array,
        required: true,
    },

    category: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    totalSold: { type: Number, default: 0 },
    totalRevenue: { type: Number, default: 0 },
    views: { type: Number, default: 0 },
    status: { type: Boolean, default: true }

})

const Product = mongoose.model.Product || mongoose.model("Product", ProductSchema)
export default Product