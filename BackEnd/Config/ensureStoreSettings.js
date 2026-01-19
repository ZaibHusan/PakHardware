import StoreSettings from "../Models/Store.schema.js";

export const ensureStoreSettings = async () => {
  const existing = await StoreSettings.findOne();
  if (!existing) {
    await StoreSettings.create({});
    console.log("Store settings initialized");
  }
};
