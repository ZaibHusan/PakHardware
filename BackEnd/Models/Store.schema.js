import mongoose from "mongoose";



const storeSettingsSchema = new mongoose.Schema(
  {
    storeName: {
      type: String,
      default: "Pak Hardware",
      trim: true
    },

    storeStatus: {
      type: Boolean,
      default: true
    },

    supportEmail: {
      type: String,
      default: "support@pakhardware.com",
      lowercase: true,
      trim: true
    },

    phone: {
      type: String,
      default: "03000000000",
      trim: true
    },

    address: {
      type: String,
      default: "Not set",
      trim: true
    },

    currency: {
      type: String,
      default: "PKR"
    },

    deliveryFee: {
      type: Number,
      default: 180
    },

    totalIncome: {
      type: Number,
      default: 0
    },

    totalOrders: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

export default mongoose.model("StoreSettings", storeSettingsSchema);
