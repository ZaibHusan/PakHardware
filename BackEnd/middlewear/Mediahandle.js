import cloudinary from "../Config/Cloudinay.js";
import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";


const storage = new CloudinaryStorage({
    cloudinary,
    params: {
        folder: "pakhardwares",
        allowedFormats: ["jpg", "png", "jpeg"],
        transformation: [
            { width: 800, height: 800, crop: "limit" },
            { fetch_format: "auto", quality: "auto" }
        ],
    }
})


const Upload = multer({ storage })

export default Upload