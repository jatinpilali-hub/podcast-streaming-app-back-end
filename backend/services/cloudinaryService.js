const cloudinary = require("../config/cloudinary");

// Upload file to cloudinary
const uploadToCloudinary = async (filePath, folder = "podcasts") => {
  try {
    const result = await cloudinary.uploader.upload(filePath, {
      folder: folder,
      resource_type: "auto"
    });

    return result.secure_url;

  } catch (error) {
    throw new Error("Cloudinary upload failed");
  }
};

// Delete file from cloudinary
const deleteFromCloudinary = async (publicId) => {
  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (error) {
    console.error("Cloudinary delete error:", error);
  }
};

module.exports = {
  uploadToCloudinary,
  deleteFromCloudinary
};