import StoreSettings from "../Models/Store.schema.js";
import { ensureStoreSettings } from "../Config/ensureStoreSettings.js";
import Order from "../Models/Order.schema.js";
import Product from "../Models/Product.schema.js";

export const getStoreSettings = async (req, res) => {
    try {
        await ensureStoreSettings();

        const storeData = await StoreSettings.findOne().lean();

        if (!storeData) {
            return res.send({
                success: false,
                message: "Store settings not found"
            });
        }

        const { storeStatus, supportEmail, deliveryFee, phone, address, currency } = storeData;

        return res.send({
            success: true,
            storeStatus,
            supportEmail,
            deliveryFee,
            phone,
            address,
            currency
        });

    } catch (error) {
        return res.send({
            success: false,
            message: error.message
        });
    }
};



export const updateSettings = async (req, res) => {
    try {
        await ensureStoreSettings();

        const {
            storeStatus,
            supportEmail,
            deliveryFee,
            phone,
            address,
            currency
        } = req.body;

        const updated = await StoreSettings.findOneAndUpdate(
            {},
            {
                storeStatus,
                supportEmail,
                deliveryFee,
                phone,
                address,
                currency
            },
            { new: true }
        );

        return res.send({
            success: true,
            message: "Store settings updated successfully",
            data: updated
        });

    } catch (error) {
        return res.send({
            success: false,
            message: error.message
        });
    }
};




