import { v2 as cloudinary} from "cloudinary";
import fs from "fs";
import dotenv from "dotenv"
dotenv.config();
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

const uploadOnCloudinary = async (localFilePath) => {
    try {
        if (!localFilePath) return null;
        const normalizedPath = localFilePath.replace(/\\/g, '/'); // fix Windows paths
        const response = await cloudinary.uploader.upload(normalizedPath, {
            resource_type: "auto"
        });

        fs.unlinkSync(localFilePath)
        return response;
    } catch(error) {
        fs.unlinkSync(localFilePath)
        console.error("Cloudinary upload failed:", error.message);
    throw new Error("Cloudinary upload failed");
    }
}

const deleteFromCloudinary = async (publicId) => {
    try {
        const result = await cloudinary.uploader.destroy(publicId)
        console.log("Deleted from cloudinary. Public id", publicId)
    } catch (error) {
        console.log("Error deleting from cloudinary", error)
        return null
    }
}

export {uploadOnCloudinary, deleteFromCloudinary}